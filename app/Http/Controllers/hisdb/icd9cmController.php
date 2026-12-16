<?php

namespace App\Http\Controllers\hisdb;

use Illuminate\Http\Request;
use App\Http\Controllers\defaultController;
use stdClass;
use DB;
use Carbon\Carbon;
use Auth;

class icd9cmController extends defaultController
{   
    var $table;
    var $duplicateCode;

    public function __construct()
    {
        $this->middleware('auth');
        $this->duplicateCode = "mmagroupcode";
    }

    public function show(Request $request)
    {   
        return view('hisdb.icd9cm.icd9cm');
    }

	public function table(Request $request)
    {
        switch($request->action){
            case 'get_table_icd9cm':
                return $this->get_table_icd9cm($request);
            default:
                return 'error happen..';
        }
    }

    public function form(Request $request)
    {   
        switch($request->action){
            case 'icd9cmCat_save':
                return $this->add_icd9cmCat($request);
            
            case 'icd9cmCat_edit':
                return $this->edit_icd9cmCat($request);
            
            case 'icd9cmCat_del':
                return $this->del_icd9cmCat($request);

            case 'icd9cm_save':
                return $this->add_icd9cm($request);
            
            case 'icd9cm_edit':
                return $this->edit_icd9cm($request);
            
            case 'icd9cm_del':
                return $this->del_icd9cm($request);
            default:
                return 'error happen..';
        }
    }
    
    public function add_icd9cmCat(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $icd9cmCat_obj = DB::table('hisdb.mmagroup')
                            ->where('compcode','=',session('compcode'))
                            ->where('mmagroupcode','=',$request->mmagroupcode);
            
            if($icd9cmCat_obj->exists()){
                throw new \Exception("Duplicate Category.");
            }
            
            DB::table('hisdb.mmagroup')
                ->insert([
                    'compcode' => session('compcode'),
                    'mmagroupcode' => $request->mmagroupcode,
                    'description' => $request->description,
                    'recstatus' => 'ACTIVE',
                    'adduser'  => session('username'),
                    'adddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            $responce = new stdClass();
            $responce->errormsg = $e->getMessage();
            $responce->request = $_REQUEST;

            return response(json_encode($responce), 500);
            
        }
        
    }

    public function edit_icd9cmCat(Request $request){
        
        DB::beginTransaction();
        try {

            DB::table('hisdb.mmagroup')
                ->where('idno','=',$request->idno)
                ->update([  
                    'description' => $request->description,
                    'recstatus' => strtoupper($request->recstatus),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                ]); 

            DB::commit();
        } catch (\Exception $e) {
            DB::rollback();

             return response($e->getMessage(), 500);
        }
    }

    public function del_icd9cmCat(Request $request){
        DB::table('hisdb.mmagroup')
            ->where('idno','=',$request->idno)
            ->update([  
                'recstatus' => 'DEACTIVE',
                'deluser' => session('username'),
                'deldate' => Carbon::now("Asia/Kuala_Lumpur"),
            ]);
    }

    public function add_icd9cm(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $icd9cm_obj = DB::table('hisdb.mmamaster')
                            ->where('compcode','=',session('compcode'))
                            ->where('mmacode','=',$request->mmacode);
            
            if($icd9cm_obj->exists()){
                throw new \Exception("Duplicate Record.");
            }
            
            DB::table('hisdb.mmamaster')
                ->insert([
                    'compcode' => session('compcode'),
                    'mmacode' => $request->mmacode,
                    'description' => $request->description,
                    'version' => 'ICD-9CM',
                    'recstatus' => 'ACTIVE',
                    'adduser'  => session('username'),
                    'adddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'lastcomputerid' => session('computerid'),
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            $responce = new stdClass();
            $responce->errormsg = $e->getMessage();
            $responce->request = $_REQUEST;

            return response(json_encode($responce), 500);
            
        }
        
    }

    public function edit_icd9cm(Request $request){
        
        DB::beginTransaction();
        try {

            DB::table('hisdb.mmamaster')
                ->where('idno','=',$request->idno)
                ->update([  
                    'description' => $request->description,
                    'recstatus' => strtoupper($request->recstatus),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastcomputerid' => session('computerid'),
                ]); 

            DB::commit();
        } catch (\Exception $e) {
            DB::rollback();

             return response($e->getMessage(), 500);
        }
    }

    public function del_icd9cm(Request $request){
        DB::table('hisdb.mmamaster')
            ->where('idno','=',$request->idno)
            ->update([  
                'recstatus' => 'DEACTIVE',
                'deluser' => session('username'),
                'deldate' => Carbon::now("Asia/Kuala_Lumpur"),
            ]);
    }

	public function get_table_icd9cm(Request $request){
        
        $table = DB::table('hisdb.mmamaster') 
                    ->where('compcode','=',session('compcode'))
                    ->where('mmacode', 'LIKE',$request->mmagroupcode.'%')
                    ->where('version', '=', 'ICD-9CM');
                
        $table = $table->orderBy($request->sidx, $request->sord);
        
        if(!empty($request->searchCol)){
            if(!empty($request->fixPost)){
                $searchCol_array = $this->fixPost3($request->searchCol);
            }else{
                $searchCol_array = $request->searchCol;
            }
            
            $count = array_count_values($searchCol_array);
            // dump($request->searchCol);
            
            foreach($count as $key => $value){
                $occur_ar = $this->index_of_occurance($key,$searchCol_array);
                
                $table = $table->where(function ($table) use ($request,$searchCol_array,$occur_ar){
                    foreach($searchCol_array as $key => $value){
                        $found = array_search($key,$occur_ar);
                        if($found !== false){
                            $table->Where($searchCol_array[$key],'like',$request->searchVal[$key]);
                        }
                    }
                });
            }
        }
        
        //////////paginate//////////
        $paginate = $table->paginate($request->rows);
        
        $responce = new stdClass();
        $responce->page = $paginate->currentPage();
        $responce->total = $paginate->lastPage();
        $responce->records = $paginate->total();
        $responce->rows = $paginate->items();
        $responce->sql = $table->toSql();
        $responce->sql_bind = $table->getBindings();
        
        return json_encode($responce);
        
    }
}