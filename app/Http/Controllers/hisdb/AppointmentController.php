<?php

namespace App\Http\Controllers\hisdb;

use Illuminate\Http\Request;
use App\Http\Controllers\defaultController;
use stdClass;
use DB;
use Auth;
use Carbon\Carbon;

class AppointmentController extends defaultController
{   

    var $table;
    var $duplicateCode;

    public function __construct()
    {
        $this->middleware('auth');
        $this->duplicateCode = "resourcecode";
    }

    public function show(Request $request)
    {   
        $ALCOLOR = DB::table('sysdb.sysparam')
                    ->where('compcode','=',session('compcode'))
                    ->where('source','=','HIS')
                    ->where('trantype','=','ALCOLOR')
                    ->first();
        
        if(Auth::user()->groupid == "patient"){
            $pat_info = DB::table('hisdb.pat_mast')
                    ->where('loginid','=',Auth::user()->username)
                    ->first();
                    
            return view('hisdb.apptrsc.apptrsc',compact('ALCOLOR','pat_info'));
        }

        return view('hisdb.apptrsc.apptrsc',compact('ALCOLOR'));
    }

    public function table(Request $request)
    {   
        switch($request->action){
            case 'populate_new_episode_by_mrn_apptrsc':
                return $this->populate_new_episode_by_mrn_apptrsc($request);
            case 'wassap_appt':
                return $this->wassap_appt($request);
                
            default:
                return 'error happen..';
        }
    }

    public function form(Request $request)
    {   
        DB::enableQueryLog();
        switch($request->action){
            case 'add':
                return $this->defaultAdd($request);
            case 'edit':
                return $this->defaultEdit($request);
            case 'del':
                return $this->defaultDel($request);
            case 'save_patient':
                if($request->oper == 'add'){
                    return $this->save_patient_add($request);
                }else if($request->oper == 'edit'){
                    return $this->save_patient_edit($request);
                }else{
                    return false; 
                }
                
            default:
                return 'error happen..';
        }
    }

    public function getEvent(Request $request){
        switch ($request->type) {
            case 'apptbook':

                $select = DB::table('hisdb.apptbook')
                    ->where('loccode','=',$request->drrsc)
                    ->where('recstatus','=',"A")
                    ->whereBetween('start', [$request->start, $request->end])
                    ->get();

                break;
            case 'appt_ph':
                $select = DB::table('hisdb.apptph')
                    ->select('apptph.datefr as start','apptph.dateto as end','apptphcolor.color as color','apptph.remark as title')
                    ->leftJoin('hisdb.apptphcolor', 'apptph.idno', '=', 'apptphcolor.phidno')
                    ->where('apptphcolor.userid', '=' , session('username'))
                    ->whereBetween('apptph.datefr', [$request->start, $request->end])
                    ->get();

                foreach ($select as $key => $value) {
                    $value->textColor = 'white';
                    $value->rendering = 'background';
                }


                break;
            case 'appt_leave':

                 $select = DB::table('hisdb.apptleave')
                    ->select('datefr as start','dateto as end','remark as title')
                    ->where('resourcecode','=',$request->drrsc)
                    ->whereBetween('datefr', [$request->start, $request->end])
                    ->get();

                foreach ($select as $key => $value) {
                    $end_ = Carbon::parse($value->end)->addDays(1);
                    $value->end=$end_->format('Y-m-d');
                }

                break;
            case 'apptbook_1':

                $select = DB::table('hisdb.apptbook')
                    ->where('loccode','=',$request->drrsc)
                    ->where('recstatus','=',"A")
                    ->whereBetween('start', [$request->start, $request->end])
                    ->get();

                break;
            default:
                return [];
                break;
        }
                    
        return $select;
    }

    public function addEvent(Request $request){

        DB::beginTransaction();

        try {

            $case = DB::table('hisdb.casetype')
                    ->where('case_code','=',$request->case)
                    ->where('compcode','=',session('compcode'))
                    ->first();

            $mrn_ = ($request->mrn == '')? '00000': $request->mrn;
            $apptidno = DB::table('hisdb.apptbook')->insertGetId([
                'title'       => strtoupper(str_pad($mrn_, 7, "0", STR_PAD_LEFT).' - '.$request->patname.' - '.$request->telhp.' - '.$case->description.' - '.substr(preg_replace("/\s+/", " ", $request->remarks), 0, 30)),
                'loccode'     => $request->doctor,
                'icnum'       => $request->icnum,
                'mrn'         => $request->mrn,
                'pat_name'    => strtoupper($request->patname),
                'start'       => $request->apptdatefr_day.' '.$request->start_time,
                'end'         => $request->apptdatefr_day.' '.$request->end_time,
                'telno'       => $request->telh,
                'apptstatus'  => $request->status,
                'telhp'       => $request->telhp,
                'case_code'   => $request->case,
                'case_desc'   => $case->description,
                'remarks'     => strtoupper($request->remarks),
                'recstatus'   => 'A',
                'adduser'     => session('username'),
                'adddate'     => Carbon::now("Asia/Kuala_Lumpur"),
                'lastuser'    => session('username'),
                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                'type'        => 'DOC',
                'compcode'    => session('compcode')
            ]);

            if($request->mrn != ''){
                $pat_mast = DB::table("hisdb.pat_mast")
                        ->where("compcode",'=',session('compcode'))
                        ->where("mrn",'=',$request->mrn)
                        ->first();

                $mrn = ltrim($request->mrn, '0');
            }else{
                $mrn = '00000';
            }

            //add preepisode
            DB::table("hisdb.pre_episode")
                ->insert([
                    "compcode" => session('compcode'),
                    "apptidno" => $apptidno,
                    "mrn" => $mrn,
                    "episno" => 0,
                    "case_code" => $request->case,
                    "admdoctor" => $request->doctor,
                    "adddate" => Carbon::now("Asia/Kuala_Lumpur"),
                    "adduser" => session('username'),
                    'episstatus' => 'WAITING',
                    'Newic'    => $request->icnum,
                    'Name'    => $request->patname,
                    'telhp'    => $request->telhp,
                    'telno'    => $request->telh,
                    'apptdate' => $request->apptdatefr_day
                ]);

            //edit no telefon dkt patmast
            if($mrn != '00000'){
                DB::table('hisdb.pat_mast')
                    ->where('compcode','=',session('compcode'))
                    ->where("mrn",'=',$mrn)
                    ->update([
                        'telhp'    => $request->telhp,
                        'telh'    => $request->telh,
                    ]);
            }

            DB::commit();

        } catch (Exception $e) {
            DB::rollback();

            return response('Error'.$e, 500);
        }
    }

    public function editEvent(Request $request){

        DB::beginTransaction();

        try {

            if(!empty($request->event_drop)){
                

                //tgk preepisode kalau dah ada episno xperlu update
                $pre_episode = DB::table("hisdb.pre_episode")
                    ->where("apptidno",'=',$request->idno);
                    
                if($pre_episode->exists()){

                    $pre_episode_obj = $pre_episode->first();
                    if($pre_episode_obj->episno == 0){
                        DB::table('hisdb.apptbook')
                            ->where('idno','=',$request->idno)
                            ->update([
                                'start'       => $request->start,
                                'end'         => $request->end
                            ]);

                        $pre_episode->update([
                            'apptdate' => $request->start
                        ]);
                    }
                }
                
            }else if(!empty($request->type) && $request->type=='transfer'){

                foreach ($request->arraytd as $key => $value) {
                    DB::table('hisdb.apptbook')
                    ->where('idno','=',$value['idno'])
                    ->update([
                        'start'       => $value['new_start'],
                        'end'         => $value['new_end']
                    ]);
                }

            }else{
                $mrn_ = ($request->mrn == '')? '00000': $request->mrn;

                $case = DB::table('hisdb.casetype')
                    ->where('case_code','=',$request->case)
                    ->where('compcode','=',session('compcode'))
                    ->first();

                DB::table('hisdb.apptbook')
                    ->where('idno','=',$request->idno)
                    ->update([
                        'title'       => strtoupper(str_pad($mrn_, 7, "0", STR_PAD_LEFT).' - '.$request->patname.' - '.$request->telhp.' - '.$case->description.' - '.substr(preg_replace("/\s+/", " ", $request->remarks), 0, 30)),
                        'loccode'     => $request->doctor,
                        'mrn'         => $request->mrn,
                        'icnum'       => $request->icnum,
                        'pat_name'    => strtoupper($request->patname),
                        'start'       => $request->apptdatefr_day.' '.$request->start_time,
                        'end'         => $request->apptdatefr_day.' '.$request->end_time,
                        'telno'       => $request->telh,
                        'apptstatus'  => $request->status,
                        'recstatus'   => 'A',
                        'telhp'       => $request->telhp,
                        'case_code'   => $request->case,
                        'case_desc'   => $case->description,
                        'remarks'     => strtoupper($request->remarks),
                        'lastuser'    => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")
                    ]);

                if($request->mrn != ''){
                    $pat_mast = DB::table("hisdb.pat_mast")
                            ->where("compcode",'=',session('compcode'))
                            ->where("mrn",'=',$request->mrn)
                            ->first();

                    $mrn = ltrim($request->mrn, '0');
                    $episno = intval($pat_mast->Episno) + 1;
                }else{
                    $mrn = '00000';
                    $episno = 0;
                }

                DB::table("hisdb.pre_episode")
                    ->where("apptidno",'=',$request->idno)
                    ->update([
                        "compcode" => session('compcode'),
                        "case_code" => $request->case,
                        "admdoctor" => $request->doctor,
                        "adddate" => Carbon::now("Asia/Kuala_Lumpur"),
                        "adduser" => session('username'),
                        'Newic'    => $request->icnum,
                        'Name'    => $request->patname,
                        'telhp'    => $request->telhp,
                        'telno'    => $request->telh,
                        'apptdate' => $request->apptdatefr_day
                    ]);

                //edit no telefon dkt patmast
                if($mrn != '00000'){
                    DB::table('hisdb.pat_mast')
                        ->where('compcode','=',session('compcode'))
                        ->where("mrn",'=',$mrn)
                        ->update([
                            'telhp'    => $request->telhp,
                            'telh'    => $request->telh,
                        ]);
                }

            }

            DB::commit();

        } catch (Exception $e) {
            DB::rollback();

            return response('Error'.$e, 500);
        }

        
    }

    public function delEvent(Request $request){

            DB::table('hisdb.apptbook')
            ->where('idno','=',$request->idno)
            ->update([
                'recstatus'   => 'D',
                'deluser'     => session('username'),
                'deldate'     => Carbon::now("Asia/Kuala_Lumpur")
            ]);
    }

    public function save_patient_add(Request $request){
        DB::beginTransaction();

        $table = DB::table('hisdb.pat_mast');

        $array_insert = [
            'compcode' => session('compcode'),
            'adduser' => session('username'),
            'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
            'recstatus' => 'A'
        ];

        foreach ($request->field as $key => $value) {
            $array_insert[$value] = $request[$request->field[$key]];
        }

        $array_insert['first_visit_date'] = Carbon::createFromFormat('d/m/Y', $request->first_visit_date);
        $array_insert['last_visit_date'] = Carbon::createFromFormat('d/m/Y', $request->last_visit_date);


        try {

            //1. save into pat_mast
            $mrn = $this->defaultSysparam($request->sysparam['source'],$request->sysparam['trantype']);
            $array_insert['MRN'] = $mrn;
            $lastidno = $table->insertGetId($array_insert);

            //2. edit apptbook mrn, telh, telhp
            $old_apptbook = DB::table('hisdb.apptbook')
                ->where('idno','=',$request->apptbook_idno)
                ->first();

            $newtitle = $mrn.' - '.$old_apptbook->pat_name.' - '.$request->telhp.' - '.$old_apptbook->case_code.' - '.$old_apptbook->remarks;

            DB::table('hisdb.apptbook')
                ->where('idno','=',$request->apptbook_idno)
                ->update([
                    'title' => $newtitle,
                    'mrn' => $mrn,
                    'telno' => $request->telh,
                    'telhp' => $request->telhp
                ]);


           
            $responce = new stdClass();
            $responce->lastMrn = $mrn;
            $responce->lastidno = $lastidno;
            echo json_encode($responce);

            DB::commit();
        } catch (Exception $e) {
            DB::rollback();
            report($e);

            return response('Error'.$e, 500);
        }
    }

    public function save_patient_edit(Request $request){
        DB::beginTransaction();

        $table = DB::table('hisdb.pat_mast');

        $array_update = [
            'compcode' => session('compcode'),
            'upduser' => session('username'),
            'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
            'recstatus' => 'A'
        ];

        foreach ($request->field as $key => $value) {
            $array_update[$value] = $request[$request->field[$key]];
        }

        array_pull($array_update, 'first_visit_date');
        array_pull($array_update, 'last_visit_date');

        try {

            //////////where//////////
            //1. edit pat_mast
            $table = $table->where('idno','=',$request->idno);
            $table->update($array_update);

            //2. edit apptbook mrn, telh, telhp
            $old_apptbook = DB::table('hisdb.apptbook')
                ->where('idno','=',$request->apptbook_idno)
                ->first();

            $newtitle = $old_apptbook->mrn.' - '.$old_apptbook->pat_name.' - '.$request->telhp.' - '.$old_apptbook->case_code.' - '.$old_apptbook->remarks;

            DB::table('hisdb.apptbook')
                ->where('idno','=',$request->apptbook_idno)
                ->update([
                    'title' => $newtitle,
                    'telno' => $request->telh,
                    'telhp' => $request->telhp
                ]);

            $queries = DB::getQueryLog();

            $responce = new stdClass();
            $responce->sql = $queries;
            echo json_encode($responce);

            DB::commit();
        } catch (Exception $e) {
            DB::rollback();

            return response('Error'.$e, 500);
        }
    }

    public function populate_new_episode_by_mrn_apptrsc(Request $request){
        $episode_latest = DB::table('hisdb.episode')
                            ->where('mrn','=',$request->mrn)
                            ->orderBy('episno', 'desc')
                            ->first();

        $pat_mast = DB::table('hisdb.pat_mast')
                            ->where('mrn','=',$request->mrn)
                            ->first();


        $responce = new stdClass();
        $responce->episode = $episode_latest;
        $responce->pat_mast = $pat_mast;
        echo json_encode($responce);
    }

    public function wassap_appt(Request $request){
        // $curl = curl_init();
        // $token = "fKG1hEhWH4GgWiVrxcrz7GTqmClByf9hDl3ahpcQ6oyyYNAPvaAq8AcXhPO7f82O";
        // $data = [
        //     'phone' => $request->telhp_arr,
        //     'message' => $request->msg,
        // ];
        // curl_setopt($curl, CURLOPT_HTTPHEADER,
        //     array(
        //         "Authorization: $token",
        //     )
        // );
        // curl_setopt($curl, CURLOPT_CUSTOMREQUEST, "POST");
        // curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
        // curl_setopt($curl, CURLOPT_POSTFIELDS, http_build_query($data));
        // curl_setopt($curl, CURLOPT_URL,  "https://jogja.wablas.com/api/send-message");
        // curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, 0);
        // curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, 0);
        // $result = curl_exec($curl);
        // curl_close($curl);
        // echo "<pre>";
        // print_r($result);
        // dump('habis');
        // dump($result);
        // $curl = curl_init();
        // $token = "8PfMecKx2LZwICbkMkYBVtLIIzmosOeFuxyVPCoZZ9oK1BCls6Wi49u";
        // $random = true;
        // $payload = [
        //     "data" => $request->telhp_arr
        // ];
        // curl_setopt($curl, CURLOPT_HTTPHEADER,
        //     array(
        //         "Authorization: $token",
        //         "Content-Type: application/json"
        //     )
        // );
        // curl_setopt($curl, CURLOPT_CUSTOMREQUEST, "POST");
        // curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
        // curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($payload) );
        // curl_setopt($curl, CURLOPT_URL,  "https://jkt.wablas.com/api/v2/send-message");
        // curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, 0);
        // curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, 0);

        // $result = curl_exec($curl);
        // curl_close($curl);

        $curl = curl_init();

        // Your API credentials
        $token = "8PfMecKx2LZwICbkMkYBVtLIIzmosOeFuxyVPCoZZ9oK1BCls6Wi49u";
        $secret_key = "ZPFbUSvS";

        // Prepare message data for multiple recipients
        $payload = [
            "data" => $request->telhp_arr
        ];

        // Set up the API request headers
        curl_setopt($curl, CURLOPT_HTTPHEADER, [
            "Authorization: $token.$secret_key",
            "Content-Type: application/json"
        ]);

        // Configure cURL options
        curl_setopt($curl, CURLOPT_CUSTOMREQUEST, "POST");
        curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($payload));
        curl_setopt($curl, CURLOPT_URL, "https://jkt.wablas.com/api/v2/send-message");
        curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, 0);
        curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, 0);

        // Execute the request
        $result = curl_exec($curl);

        // Check for errors
        if(curl_errno($curl)) {
            echo 'Request failed: ' . curl_error($curl);
        }

        // Close cURL session
        curl_close($curl);

        // Display the result
        // echo "<pre>";
        // print_r($result);
        // echo "</pre>";
        
        $responce = new stdClass();
        $responce->done = 'done';
        echo json_encode($responce);
    }

}
