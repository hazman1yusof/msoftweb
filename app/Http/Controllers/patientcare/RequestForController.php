<?php

namespace App\Http\Controllers\patientcare;

use Illuminate\Http\Request;
use App\Http\Controllers\defaultController;
use stdClass;
use DB;
use Carbon\Carbon;
use PDF;

class RequestForController extends defaultController
{
    
    var $table;
    
    public function __construct()
    {
        $this->middleware('auth');
    }
    
    public function show(Request $request)
    {
        return view('patientcare.requestfor');
    }
    
    public function table(Request $request)
    {
        switch($request->action){
            case 'get_table_otbook':
                return $this->get_table_otbook($request);
            case 'get_table_radClinic':
                return $this->get_table_radClinic($request);
            case 'get_table_labClinic':
                return $this->get_table_labClinic($request);
            case 'get_datatable_labClinic':
                return $this->get_datatable_labClinic($request);
            case 'get_table_mri':
                return $this->get_table_mri($request);
            case 'get_table_physio':
                return $this->get_table_physio($request);
            case 'get_table_dressing':
                return $this->get_table_dressing($request);
            case 'get_table_preContrast':
                return $this->get_table_preContrast($request);
            case 'get_table_consentForm':
                return $this->get_table_consentForm($request);
            case 'get_table_referralLetterReqfor':
                return $this->get_table_referralLetterReqfor($request);
            case 'get_table_card_noninv':
                return $this->get_table_card_noninv($request);
            case 'get_table_followupReqfor':
                return $this->get_table_followupReqfor($request);
            case 'get_doctor_fup':
                return $this->get_doctor_fup($request);
            case 'referralLetter_print':
                return $this->referralLetter_print($request);
            case 'card_noninv_print':
                return $this->card_noninv_print($request);
            case 'referralLetter_freetext_print':
                return $this->referralLetter_freetext_print($request);
            default:
                return 'error happen..';
        }
    }
    
    public function form(Request $request)
    {
        DB::enableQueryLog();
        
        switch($request->action){
            case 'save_otbook':
                switch($request->oper){
                    case 'add':
                        return $this->add_otbook($request);
                    case 'edit':
                        return $this->edit_otbook($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_radClinic':
                switch($request->oper){
                    case 'add':
                        return $this->add_radClinic($request);
                    case 'edit':
                        return $this->edit_radClinic($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_labClinic':
                switch($request->oper){
                    case 'add':
                        return $this->add_labClinic($request);
                    case 'edit':
                        return $this->edit_labClinic($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_mri':
                switch($request->oper){
                    case 'add':
                        return $this->add_mri($request);
                    case 'edit':
                        return $this->edit_mri($request);
                    default:
                        return 'error happen..';
                }
            
            case 'accept_mri':
                return $this->accept_mri($request);
            
            case 'save_physio':
                switch($request->oper){
                    case 'add':
                        return $this->add_physio($request);
                    case 'edit':
                        return $this->edit_physio($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_dressing':
                switch($request->oper){
                    case 'add':
                        return $this->add_dressing($request);
                    case 'edit':
                        return $this->edit_dressing($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_preContrast':
                switch($request->oper){
                    case 'add':
                        return $this->add_preContrast($request);
                    case 'edit':
                        return $this->edit_preContrast($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_consentForm':
                switch($request->oper){
                    case 'add':
                        return $this->add_consentForm($request);
                    case 'edit':
                        return $this->edit_consentForm($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_referralLetter':
                switch($request->oper){
                    case 'add':
                        return $this->edit_referralLetter($request);
                    case 'edit':
                        return $this->edit_referralLetter($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_referralLetter_freetext':
                switch($request->oper){
                    case 'add':
                        return $this->edit_referralLetter_freetext($request);
                    case 'edit':
                        return $this->edit_referralLetter_freetext($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_card_noninv':
                switch($request->oper){
                    case 'add':
                        return $this->edit_card_noninv($request);
                    case 'edit':
                        return $this->edit_card_noninv($request);
                    default:
                        return 'error happen..';
                }
            
            case 'save_followupReqfor':
                switch($request->oper){
                    case 'add':
                        return $this->edit_followup($request);
                    case 'edit':
                        return $this->edit_followup($request);
                    default:
                        return 'error happen..';
                }
            
            default:
                return 'error happen..';
        }
    }
    
    public function add_otbook(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            DB::table('hisdb.pat_otbook')
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'iPesakit' => $request->iPesakit,
                    'req_type' => $request->req_type,
                    'op_date' => $request->op_date,
                    'oper_type' => $request->oper_type,
                    'oper_type2' => $request->oper_type2,
                    'oper_type3' => $request->oper_type3,
                    'oper_type4' => $request->oper_type4,
                    'oper_type5' => $request->oper_type5,
                    'adm_type' => $request->adm_type,
                    'anaesthetist' => $request->anaesthetist,
                    'diagnosis' => $request->ot_diagnosis,
                    'diagnosedby' => strtoupper($request->ot_diagnosedby),
                    'remarks' => $request->ot_remarks,
                    'doctorname'  => strtoupper($request->ot_doctorname),
                    'adduser'  => strtoupper($request->ot_lastuser),
                    'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'lastuser' => strtoupper($request->ot_lastuser),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'computerid' => session('computerid'),
                ]);
            
            if($request->req_type == 'WARD'){
                DB::table('hisdb.episode')
                    ->where('mrn','=',$request->mrn)
                    ->where('episno','=',$request->episno)
                    ->where('compcode','=',session('compcode'))
                    ->update([
                        'ward' => $request->ReqFor_ward,
                        'bed' => $request->ReqFor_bed,
                        'bedtype' => $request->ReqFor_bedtype,
                        'room' => $request->ReqFor_room,
                        'epistycode' => 'IP',
                        // 'reff_ed' => '1',
                        'lastuser'  => strtoupper($request->ot_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    ]);
                
                DB::table('hisdb.queue') 
                    ->where('mrn','=',$request->mrn)
                    ->where('episno','=',$request->episno)
                    ->where('compcode','=',session('compcode'))
                    ->update([
                        'bed' => $request->ReqFor_bed,
                        'bedtype' => $request->ReqFor_bedtype,
                        'room' => $request->ReqFor_room,
                        'epistycode' => 'IP',
                        'chggroup' => 'IP',
                        'reg_date' => Carbon::now("Asia/Kuala_Lumpur"),
                        'lastuser'  => strtoupper($request->ot_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    ]);
                
                $episode = DB::table('hisdb.episode')
                            ->where('compcode',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->first();
                
                $patmast = DB::table('hisdb.pat_mast')
                            ->where('compcode',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->first();
                
                $bed_obj = DB::table('hisdb.bed')
                            ->where('compcode','=',session('compcode'))
                            ->where('bednum','=',$request->ReqFor_bed);
                
                if($bed_obj->exists()){
                    DB::table('hisdb.bedalloc')
                        ->insert([  
                            'mrn' => $request->mrn,
                            'episno' => $request->episno,
                            'name' => $patmast->Name,
                            'astatus' => "OCCUPIED",
                            'ward' =>  $request->ReqFor_ward,
                            'room' =>  $request->ReqFor_room,
                            'bednum' =>  $request->ReqFor_bed,
                            'asdate' => Carbon::now("Asia/Kuala_Lumpur"),
                            'astime' => Carbon::now("Asia/Kuala_Lumpur"),
                            'compcode' => session('compcode'),
                            'adduser' => strtoupper(session('username')),
                            'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                            'computerid' => session('computerid')
                        ]);
                    
                    DB::table('hisdb.bed')
                        ->where('compcode','=',session('compcode'))
                        ->where('bednum','=',$request->ReqFor_bed)
                        ->update([
                            'occup' => "OCCUPIED",
                            'mrn' => $request->mrn,
                            'episno' => $request->episno,
                            'name' => $patmast->Name,
                            'admdoctor' => $episode->admdoctor,
                            'upduser' => strtoupper(session('username')),
                            'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
                            'computerid' => session('computerid'),
                            'newic' => $patmast->Newic
                        ]);
                }
            }else if($request->req_type == 'OT'){
                $this->transfer_to_OT($request);
                // DB::table('hisdb.pat_otbook')
                //     ->insert([
                //         'compcode' => session('compcode'),
                //         'mrn' => $request->mrn,
                //         'episno' => $request->episno,
                //         'iPesakit' => $request->iPesakit,
                //         'req_type' => $request->req_type,
                //         'op_date' => $request->op_date,
                //         'oper_type' => $request->oper_type,
                //          'oper_type2' => $request->oper_type2,
                //          'oper_type3' => $request->oper_type3,
                //          'oper_type4' => $request->oper_type4,
                //          'oper_type5' => $request->oper_type5,
                //         'adm_type' => $request->adm_type,
                //         'anaesthetist' => $request->anaesthetist,
                //         'diagnosis' => $request->ot_diagnosis,
                //         'diagnosedby' => strtoupper($request->ot_diagnosedby),
                //         'remarks' => $request->ot_remarks,
                //         'doctorname'  => strtoupper($request->ot_doctorname),
                //         'adduser'  => strtoupper($request->ot_lastuser),
                //         'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                //         'lastuser' => strtoupper($request->ot_lastuser),
                //         'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                //         'computerid' => session('computerid'),
                //     ]);
            }
            
            if(!empty($request->iPesakit)){
                $pat_mast = DB::table('hisdb.pat_mast')
                            ->where('CompCode',session('compcode'))
                            ->where('MRN',$request->mrn)
                            ->first();
                
                if($pat_mast->iPesakit != $request->iPesakit){
                    DB::table('hisdb.pat_mast')
                        ->where('CompCode',session('compcode'))
                        ->where('MRN',$request->mrn)
                        ->update([
                            'iPesakit' => $request->iPesakit,
                        ]);
                }
            }
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }        
    }
    
    public function edit_otbook(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $pat_otbook = DB::table('hisdb.pat_otbook')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));
            
            if($pat_otbook->exists()){
                $pat_otbook
                    ->update([
                        'iPesakit' => $request->iPesakit,
                        'req_type' => $request->req_type,
                        'op_date' => $request->op_date,
                        'oper_type' => $request->oper_type,
                        'oper_type2' => $request->oper_type2,
                        'oper_type3' => $request->oper_type3,
                        'oper_type4' => $request->oper_type4,
                        'oper_type5' => $request->oper_type5,
                        'adm_type' => $request->adm_type,
                        'anaesthetist' => $request->anaesthetist,
                        'diagnosis' => $request->ot_diagnosis,
                        'diagnosedby' => strtoupper($request->ot_diagnosedby),
                        'remarks' => $request->ot_remarks,
                        'doctorname'  => strtoupper($request->ot_doctorname),
                        'upduser'  => strtoupper($request->ot_lastuser),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => strtoupper($request->ot_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_otbook')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'iPesakit' => $request->iPesakit,
                        'req_type' => $request->req_type,
                        'op_date' => $request->op_date,
                        'oper_type' => $request->oper_type,
                        'oper_type2' => $request->oper_type2,
                        'oper_type3' => $request->oper_type3,
                        'oper_type4' => $request->oper_type4,
                        'oper_type5' => $request->oper_type5,
                        'adm_type' => $request->adm_type,
                        'anaesthetist' => $request->anaesthetist,
                        'diagnosis' => $request->ot_diagnosis,
                        'diagnosedby' => strtoupper($request->ot_diagnosedby),
                        'remarks' => $request->ot_remarks,
                        'doctorname'  => strtoupper($request->ot_doctorname),
                        'adduser'  => strtoupper($request->ot_lastuser),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => strtoupper($request->ot_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }

            if($request->req_type == 'OT'){
                $this->transfer_to_OT($request);
            }
            
            DB::table('hisdb.episode')
                ->where('mrn','=',$request->mrn)
                ->where('episno','=',$request->episno)
                ->where('compcode','=',session('compcode'))
                ->update([
                    'reff_ed' => '1',
                    'lastuser'  => strtoupper($request->ot_lastuser),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);
            
            if(!empty($request->iPesakit)){
                $pat_mast = DB::table('hisdb.pat_mast')
                            ->where('CompCode',session('compcode'))
                            ->where('MRN',$request->mrn)
                            ->first();
                
                if($pat_mast->iPesakit != $request->iPesakit){
                    DB::table('hisdb.pat_mast')
                        ->where('CompCode',session('compcode'))
                        ->where('MRN',$request->mrn)
                        ->update([
                            'iPesakit' => $request->iPesakit,
                        ]);
                }
            }
            
            $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function get_table_otbook(Request $request){
        
        $pat_otbook_bed_obj = DB::table('hisdb.bed')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);
        
        $pat_otbook_obj = DB::table('hisdb.pat_otbook')
                        ->select('idno','compcode','mrn','episno','iPesakit as p_iPesakit','req_type','op_date','oper_type','oper_type2','oper_type3','oper_type4','oper_type5','adm_type','anaesthetist','diagnosis as ot_diagnosis','diagnosedby as ot_diagnosedby','remarks as ot_remarks','doctorname as ot_doctorname','adduser','adddate','upduser','upddate','lastuser as ot_lastuser','lastupdate','computerid')
                        ->where('compcode','=',session('compcode'))
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno);
        
        $nurshandover_obj = DB::table('nursing.nurshandover')
                            ->select('bpsys_stand as vs_bp_sys1','bpdias_stand as vs_bp_dias2','spo2 as vs_spo','hr as vs_pulse','gxt as vs_gxt','temp_ as vs_temperature','weight as vs_weight','height as vs_height','respiration as vs_respiration')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);
        
        $nursassessment_obj = DB::table('nursing.nursassessment')
                            ->select('vs_bp_sys1 as vs_bp_sys1','vs_bp_dias2 as vs_bp_dias2','vs_spo as vs_spo','vs_pulse as vs_pulse','vs_gxt as vs_gxt','vs_temperature as vs_temperature','vs_weight as vs_weight','vs_height as vs_height','vs_respiration as vs_respiration')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);
        
        $nurshistory_obj = DB::table('nursing.nurshistory')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn);
        
        $patmast_obj = DB::table('hisdb.pat_mast')
                        ->select('iPesakit')
                        ->where('compcode',session('compcode'))
                        ->where('mrn','=',$request->mrn);
        
        $responce = new stdClass();
        
        if($pat_otbook_bed_obj->exists()){
            $pat_otbook_bed_obj = $pat_otbook_bed_obj->first();
            $responce->pat_otbook_bed = $pat_otbook_bed_obj;
        }
        
        if($pat_otbook_obj->exists()){
            $pat_otbook_obj = $pat_otbook_obj->first();
            $responce->pat_otbook = $pat_otbook_obj;
        }
        
        if($nurshandover_obj->exists()){
            $nurshandover_obj = $nurshandover_obj->first();
            $responce->nurshandover = $nurshandover_obj;
        }
        
        if($nursassessment_obj->exists()){
            $nursassessment_obj = $nursassessment_obj->first();
            $responce->nursassessment = $nursassessment_obj;
        }
        
        if($nurshistory_obj->exists()){
            $nurshistory_obj = $nurshistory_obj->first();
            $responce->nurshistory = $nurshistory_obj;
        }
        
        if($patmast_obj->exists()){
            $patmast_obj = $patmast_obj->first();
            
            $iPesakit = $patmast_obj->iPesakit;
            $responce->iPesakit = $iPesakit;
        }
        
        return json_encode($responce);
        
    }
    
    public function add_radClinic(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $episode = DB::table('hisdb.episode')
                        ->select('newcaseP','newcaseNP','followupP','followupNP')
                        ->where('compcode',session('compcode'))
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno);
            
            if($episode->exists()){
                $episode_obj = $episode->first();
                
                if(!empty($episode_obj->newcaseP) || !empty($episode_obj->newcaseNP)){
                    if($request->rad_pregnant == 1){
                        $episode
                            ->update([
                                'newcaseP' => 1,
                                'newcaseNP' => null,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }else if($request->rad_pregnant == 0){
                        $episode
                            ->update([
                                'newcaseP' => null,
                                'newcaseNP' => 1,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }
                }else if(!empty($episode_obj->followupP) || !empty($episode_obj->followupNP)){
                    if($request->rad_pregnant == 1){
                        $episode
                            ->update([
                                'followupP' => 1,
                                'followupNP' => null,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }else if($request->rad_pregnant == 0){
                        $episode
                            ->update([
                                'followupP' => null,
                                'followupNP' => 1,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }
                }
            }
            
            // $nursassessment = DB::table('nursing.nursassessment')
            //                 ->where('mrn','=',$request->mrn)
            //                 ->where('episno','=',$request->episno)
            //                 ->where('compcode','=',session('compcode'));
            
            // if($nursassessment->exists()){
            //     $nursassessment
            //         ->update([
            //             'vs_weight' => $request->rad_weight,
            //             'lastuser'  => session('username'),
            //             'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //         ]);
            // }
            
            // $pathealth = DB::table('hisdb.pathealth')
            //             ->where('mrn','=',$request->mrn)
            //             ->where('episno','=',$request->episno)
            //             ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('Y-m-d'))
            //             ->where('recordtime','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('H:i:s'))
            //             ->where('compcode','=',session('compcode'));
            
            // if($pathealth->exists()){
            //     $pathealth
            //         ->update([
            //             'weight' => $request->rad_weight,
            //             'lastuser'  => session('username'),
            //             'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //         ]);
            // }
            
            $pathistory = DB::table('hisdb.pathistory')
                        ->where('mrn','=',$request->mrn)
                        // ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate))
                        ->where('compcode','=',session('compcode'));
            
            if($pathistory->exists()){
                $pathistory
                    ->update([
                        'allergyh' => $request->rad_allergy,
                        'lastuser'  => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    ]);
            }else{
                DB::table('hisdb.pathistory')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'adduser' => session('username'),
                        'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'allergyh' => $request->rad_allergy
                    ]);
            }
            
            $pat_radiology = DB::table('hisdb.pat_radiology')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($pat_radiology->exists()){
                $pat_radiology
                    ->update([
                        'iPesakit' => $request->iPesakit,
                        'weight' => $request->rad_weight,
                        'pt_condition' => $request->pt_condition,
                        'LMP' => $request->LMP,
                        'xray' => $request->xray,
                        'xray_date' => $request->xray_date,
                        'xray_remark' => $request->xray_remark,
                        'mri' => $request->mri,
                        'mri_date' => $request->mri_date,
                        'mri_remark' => $request->mri_remark,
                        'angio' => $request->angio,
                        'angio_date' => $request->angio_date,
                        'angio_remark' => $request->angio_remark,
                        'ultrasound' => $request->ultrasound,
                        'ultrasound_date' => $request->ultrasound_date,
                        'ultrasound_remark' => $request->ultrasound_remark,
                        'ct' => $request->ct,
                        'ct_date' => $request->ct_date,
                        'ct_remark' => $request->ct_remark,
                        'fluroscopy' => $request->fluroscopy,
                        'fluroscopy_date' => $request->fluroscopy_date,
                        'fluroscopy_remark' => $request->fluroscopy_remark,
                        'mammogram' => $request->mammogram,
                        'mammogram_date' => $request->mammogram_date,
                        'mammogram_remark' => $request->mammogram_remark,
                        'bmd' => $request->bmd,
                        'bmd_date' => $request->bmd_date,
                        'bmd_remark' => $request->bmd_remark,
                        'clinicaldata' => $request->clinicaldata,
                        'doctorname'  => strtoupper($request->radClinic_doctorname),
                        'rad_note' => $request->rad_note,
                        'radiologist'  => strtoupper($request->radClinic_radiologist),
                        'upduser'  => session('username'),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_radiology')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'iPesakit' => $request->iPesakit,
                        'weight' => $request->rad_weight,
                        'pt_condition' => $request->pt_condition,
                        'LMP' => $request->LMP,
                        'xray' => $request->xray,
                        'xray_date' => $request->xray_date,
                        'xray_remark' => $request->xray_remark,
                        'mri' => $request->mri,
                        'mri_date' => $request->mri_date,
                        'mri_remark' => $request->mri_remark,
                        'angio' => $request->angio,
                        'angio_date' => $request->angio_date,
                        'angio_remark' => $request->angio_remark,
                        'ultrasound' => $request->ultrasound,
                        'ultrasound_date' => $request->ultrasound_date,
                        'ultrasound_remark' => $request->ultrasound_remark,
                        'ct' => $request->ct,
                        'ct_date' => $request->ct_date,
                        'ct_remark' => $request->ct_remark,
                        'fluroscopy' => $request->fluroscopy,
                        'fluroscopy_date' => $request->fluroscopy_date,
                        'fluroscopy_remark' => $request->fluroscopy_remark,
                        'mammogram' => $request->mammogram,
                        'mammogram_date' => $request->mammogram_date,
                        'mammogram_remark' => $request->mammogram_remark,
                        'bmd' => $request->bmd,
                        'bmd_date' => $request->bmd_date,
                        'bmd_remark' => $request->bmd_remark,
                        'clinicaldata' => $request->clinicaldata,
                        'doctorname'  => strtoupper($request->radClinic_doctorname),
                        'rad_note' => $request->rad_note,
                        'radiologist'  => strtoupper($request->radClinic_radiologist),
                        'adduser'  => session('username'),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            if(!empty($request->iPesakit)){
                $pat_mast = DB::table('hisdb.pat_mast')
                            ->where('CompCode',session('compcode'))
                            ->where('MRN',$request->mrn)
                            ->first();
                
                if($pat_mast->iPesakit != $request->iPesakit){
                    DB::table('hisdb.pat_mast')
                        ->where('CompCode',session('compcode'))
                        ->where('MRN',$request->mrn)
                        ->update([
                            'iPesakit' => $request->iPesakit,
                        ]);
                }
            }
            
            // DB::table('hisdb.episode')
            //     ->where('mrn','=',$request->mrn)
            //     ->where('episno','=',$request->episno)
            //     ->where('compcode','=',session('compcode'))
            //     ->update([
            //         'reff_rad' => '1',
            //         'lastuser'  => session('username'),
            //         'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //     ]);
            
            // $pat_mri = DB::table('hisdb.pat_mri')
            //             ->where('mrn','=',$request->mrn)
            //             ->where('episno','=',$request->episno)
            //             ->where('compcode','=',session('compcode'));
            
            // if($pat_mri->exists()){
            //     $pat_mri
            //         ->update([
            //             'radiologist' => session('username'),
            //         ]);
            // }

            $this->transfer_to_radiology($request);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }
    
    public function edit_radClinic(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $episode = DB::table('hisdb.episode')
                        ->select('newcaseP','newcaseNP','followupP','followupNP')
                        ->where('compcode',session('compcode'))
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno);
            
            if($episode->exists()){
                $episode_obj = $episode->first();
                
                if(!empty($episode_obj->newcaseP) || !empty($episode_obj->newcaseNP)){
                    if($request->rad_pregnant == 1){
                        $episode
                            ->update([
                                'newcaseP' => 1,
                                'newcaseNP' => null,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }else if($request->rad_pregnant == 0){
                        $episode
                            ->update([
                                'newcaseP' => null,
                                'newcaseNP' => 1,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }
                }else if(!empty($episode_obj->followupP) || !empty($episode_obj->followupNP)){
                    if($request->rad_pregnant == 1){
                        $episode
                            ->update([
                                'followupP' => 1,
                                'followupNP' => null,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }else if($request->rad_pregnant == 0){
                        $episode
                            ->update([
                                'followupP' => null,
                                'followupNP' => 1,
                                'reff_rad' => '1',
                                'lastuser'  => session('username'),
                                'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                            ]);
                    }
                }
            }
            
            // $nursassessment = DB::table('nursing.nursassessment')
            //                 ->where('mrn','=',$request->mrn)
            //                 ->where('episno','=',$request->episno)
            //                 ->where('compcode','=',session('compcode'));
            
            // if($nursassessment->exists()){
            //     $nursassessment
            //         ->update([
            //             'vs_weight' => $request->rad_weight,
            //             'lastuser'  => session('username'),
            //             'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //         ]);
            // }
            
            // $pathealth = DB::table('hisdb.pathealth')
            //             ->where('mrn','=',$request->mrn)
            //             ->where('episno','=',$request->episno)
            //             ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('Y-m-d'))
            //             ->where('recordtime','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('H:i:s'))
            //             ->where('compcode','=',session('compcode'));
            
            // if($pathealth->exists()){
            //     $pathealth
            //         ->update([
            //             'weight' => $request->rad_weight,
            //             'lastuser'  => session('username'),
            //             'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //         ]);
            // }
            
            $pathistory = DB::table('hisdb.pathistory')
                        ->where('mrn','=',$request->mrn)
                        // ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate))
                        ->where('compcode','=',session('compcode'));
            
            if($pathistory->exists()){
                $pathistory
                    ->update([
                        'allergyh' => $request->rad_allergy,
                        'lastuser'  => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    ]);
            }else{
                DB::table('hisdb.pathistory')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'adduser' => session('username'),
                        'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'allergyh' => $request->rad_allergy
                    ]);
            }
            
            $pat_radiology = DB::table('hisdb.pat_radiology')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($pat_radiology->exists()){
                $pat_radiology
                    ->update([
                        'iPesakit' => $request->iPesakit,
                        'weight' => $request->rad_weight,
                        'pt_condition' => $request->pt_condition,
                        'LMP' => $request->LMP,
                        'xray' => $request->xray,
                        'xray_date' => $request->xray_date,
                        'xray_remark' => $request->xray_remark,
                        'mri' => $request->mri,
                        'mri_date' => $request->mri_date,
                        'mri_remark' => $request->mri_remark,
                        'angio' => $request->angio,
                        'angio_date' => $request->angio_date,
                        'angio_remark' => $request->angio_remark,
                        'ultrasound' => $request->ultrasound,
                        'ultrasound_date' => $request->ultrasound_date,
                        'ultrasound_remark' => $request->ultrasound_remark,
                        'ct' => $request->ct,
                        'ct_date' => $request->ct_date,
                        'ct_remark' => $request->ct_remark,
                        'fluroscopy' => $request->fluroscopy,
                        'fluroscopy_date' => $request->fluroscopy_date,
                        'fluroscopy_remark' => $request->fluroscopy_remark,
                        'mammogram' => $request->mammogram,
                        'mammogram_date' => $request->mammogram_date,
                        'mammogram_remark' => $request->mammogram_remark,
                        'bmd' => $request->bmd,
                        'bmd_date' => $request->bmd_date,
                        'bmd_remark' => $request->bmd_remark,
                        'clinicaldata' => $request->clinicaldata,
                        'doctorname'  => strtoupper($request->radClinic_doctorname),
                        'rad_note' => $request->rad_note,
                        'radiologist'  => strtoupper($request->radClinic_radiologist),
                        'upduser'  => session('username'),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_radiology')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'iPesakit' => $request->iPesakit,
                        'weight' => $request->rad_weight,
                        'pt_condition' => $request->pt_condition,
                        'LMP' => $request->LMP,
                        'xray' => $request->xray,
                        'xray_date' => $request->xray_date,
                        'xray_remark' => $request->xray_remark,
                        'mri' => $request->mri,
                        'mri_date' => $request->mri_date,
                        'mri_remark' => $request->mri_remark,
                        'angio' => $request->angio,
                        'angio_date' => $request->angio_date,
                        'angio_remark' => $request->angio_remark,
                        'ultrasound' => $request->ultrasound,
                        'ultrasound_date' => $request->ultrasound_date,
                        'ultrasound_remark' => $request->ultrasound_remark,
                        'ct' => $request->ct,
                        'ct_date' => $request->ct_date,
                        'ct_remark' => $request->ct_remark,
                        'fluroscopy' => $request->fluroscopy,
                        'fluroscopy_date' => $request->fluroscopy_date,
                        'fluroscopy_remark' => $request->fluroscopy_remark,
                        'mammogram' => $request->mammogram,
                        'mammogram_date' => $request->mammogram_date,
                        'mammogram_remark' => $request->mammogram_remark,
                        'bmd' => $request->bmd,
                        'bmd_date' => $request->bmd_date,
                        'bmd_remark' => $request->bmd_remark,
                        'clinicaldata' => $request->clinicaldata,
                        'doctorname'  => strtoupper($request->radClinic_doctorname),
                        'rad_note' => $request->rad_note,
                        'radiologist'  => strtoupper($request->radClinic_radiologist),
                        'adduser'  => session('username'),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            if(!empty($request->iPesakit)){
                $pat_mast = DB::table('hisdb.pat_mast')
                            ->where('CompCode',session('compcode'))
                            ->where('MRN',$request->mrn)
                            ->first();
                
                if($pat_mast->iPesakit != $request->iPesakit){
                    DB::table('hisdb.pat_mast')
                        ->where('CompCode',session('compcode'))
                        ->where('MRN',$request->mrn)
                        ->update([
                            'iPesakit' => $request->iPesakit,
                        ]);
                }
            }
            
            // DB::table('hisdb.episode')
            //     ->where('mrn','=',$request->mrn)
            //     ->where('episno','=',$request->episno)
            //     ->where('compcode','=',session('compcode'))
            //     ->update([
            //         'reff_rad' => '1',
            //         'lastuser'  => session('username'),
            //         'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //     ]);
            
            // $pat_mri = DB::table('hisdb.pat_mri')
            //             ->where('mrn','=',$request->mrn)
            //             ->where('episno','=',$request->episno)
            //             ->where('compcode','=',session('compcode'));
            
            // if($pat_mri->exists()){
            //     $pat_mri
            //         ->update([
            //             'radiologist' => session('username'),
            //         ]);
            // }
            $this->transfer_to_radiology($request);
            
            // $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        } 
    }
    
    public function add_labClinic(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            // $pat_laboratory = DB::table('hisdb.pat_laboratory')
            //                 ->where('mrn','=',$request->mrn)
            //                 ->where('episno','=',$request->episno)
            //                 ->where('idno','=',$request->idno)
            //                 ->where('compcode','=',session('compcode'));
            
            // if($pat_laboratory->exists()){
            //     $pat_laboratory
            //         ->update([
            //             'compcode' => session('compcode'),
            //             'mrn' => $request->mrn,
            //             'episno' => $request->episno,
            //             'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
            //             'addtime' => Carbon::now("Asia/Kuala_Lumpur"),
            //             'labno' => $request->labno,
            //             'status' => $request->status,
            //             'history' => $request->history,
            //             'clinicfinds' => $request->clinicfinds,
            //             'diagnosis' => $request->diagnosis,
            //             'lastdosedate' => $request->lastdosedate,
            //             'lastdosetime' => $request->lastdosetime,
            //             'specimenty' => $request->specimenty,
            //             'specimentytxt' => $request->specimentytxt,
            //             'collectedby' => $request->collectedby,
            //             'specimendate' => $request->specimendate,
            //             'specimentime' => $request->specimentime,
            //             'fasting' => $request->fasting,
            //             'pregnant' => $request->pregnant,
            //             'gestationweek' => $request->gestationweek,
            //         ]);
            // }else{
                DB::table('hisdb.pat_laboratory')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'addtime' => Carbon::now("Asia/Kuala_Lumpur"),
                        'labno' => $request->labno,
                        'status' => $request->status,
                        'history' => $request->history,
                        'clinicfinds' => $request->clinicfinds,
                        'diagnosis' => $request->diagnosis,
                        'lastdosedate' => $request->lastdosedate,
                        'lastdosetime' => $request->lastdosetime,
                        'specimenty' => $request->specimenty,
                        'specimentytxt' => $request->specimentytxt,
                        'collectedby' => $request->collectedby,
                        'specimendate' => $request->specimendate,
                        'specimentime' => $request->specimentime,
                        'fasting' => $request->fasting,
                        'pregnant' => $request->pregnant,
                        'gestationweek' => $request->gestationweek,
                    ]);
            // }

            $this->transfer_to_laboratory($request);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }
    
    public function edit_labClinic(Request $request){
       DB::beginTransaction();
        
        try {
            
            $pat_laboratory = DB::table('hisdb.pat_laboratory')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('idno','=',$request->idno)
                            ->where('compcode','=',session('compcode'));
            
            if($pat_laboratory->exists()){
                $pat_laboratory
                    ->update([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'addtime' => Carbon::now("Asia/Kuala_Lumpur"),
                        'labno' => $request->labno,
                        'status' => $request->status,
                        'history' => $request->history,
                        'clinicfinds' => $request->clinicfinds,
                        'diagnosis' => $request->diagnosis,
                        'lastdosedate' => $request->lastdosedate,
                        'lastdosetime' => $request->lastdosetime,
                        'specimenty' => $request->specimenty,
                        'specimentytxt' => $request->specimentytxt,
                        'collectedby' => $request->collectedby,
                        'specimendate' => $request->specimendate,
                        'specimentime' => $request->specimentime,
                        'fasting' => $request->fasting,
                        'pregnant' => $request->pregnant,
                        'gestationweek' => $request->gestationweek,
                    ]);
            }else{
                DB::table('hisdb.pat_laboratory')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'addtime' => Carbon::now("Asia/Kuala_Lumpur"),
                        'labno' => $request->labno,
                        'status' => $request->status,
                        'history' => $request->history,
                        'clinicfinds' => $request->clinicfinds,
                        'diagnosis' => $request->diagnosis,
                        'lastdosedate' => $request->lastdosedate,
                        'lastdosetime' => $request->lastdosetime,
                        'specimenty' => $request->specimenty,
                        'specimentytxt' => $request->specimentytxt,
                        'collectedby' => $request->collectedby,
                        'specimendate' => $request->specimendate,
                        'specimentime' => $request->specimentime,
                        'fasting' => $request->fasting,
                        'pregnant' => $request->pregnant,
                        'gestationweek' => $request->gestationweek,
                    ]);
            }

            $this->transfer_to_laboratory($request);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }

    public function transfer_to_laboratory(Request $request){
        $queue = DB::table('hisdb.queue')
                    ->where('mrn','=',$request->mrn)
                    ->where('episno','=',$request->episno)
                    ->where('deptcode','=','LAB');

        DB::table('hisdb.queue')
            ->where('compcode',session('compcode'))
            ->where('mrn',$request->mrn)
            ->where('episno',$request->episno)
            ->where('deptcode','ALL')
            ->update([
                'bed2' => '2'
            ]);

        if(!$queue->exists()){
            DB::table('hisdb.queue') 
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'deptcode' =>'LAB',
                    'epistycode' => 'OP',
                    'chggroup' => 'OP',
                    'reg_date' => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'bed2' => '2',
                ]);
        }
    }

    public function transfer_to_radiology(Request $request){
        $queue = DB::table('hisdb.queue')
                    ->where('mrn','=',$request->mrn)
                    ->where('episno','=',$request->episno)
                    ->where('deptcode','=','RAD');

        DB::table('hisdb.queue')
            ->where('compcode',session('compcode'))
            ->where('mrn',$request->mrn)
            ->where('episno',$request->episno)
            ->where('deptcode','ALL')
            ->update([
                'bed3' => '2'
            ]);

        if(!$queue->exists()){
            DB::table('hisdb.queue') 
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'deptcode' =>'RAD',
                    'epistycode' => 'OP',
                    'chggroup' => 'OP',
                    'reg_date' => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'bed3' => '2',
                ]);
        }
    }

    public function transfer_to_rehab(Request $request){
        $queue = DB::table('hisdb.queue')
                    ->where('mrn','=',$request->mrn)
                    ->where('episno','=',$request->episno)
                    ->where('deptcode','=','PHY');

        DB::table('hisdb.queue')
            ->where('compcode',session('compcode'))
            ->where('mrn',$request->mrn)
            ->where('episno',$request->episno)
            ->where('deptcode','ALL')
            ->update([
                'bed4' => '2'
            ]);

        if(!$queue->exists()){
            DB::table('hisdb.queue') 
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'deptcode' =>'PHY',
                    'epistycode' => 'OP',
                    'chggroup' => 'OP',
                    'reg_date' => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'bed4' => '2',
                ]);
        }
    }

    public function transfer_to_OT(Request $request){
        $queue = DB::table('hisdb.queue')
                    ->where('mrn','=',$request->mrn)
                    ->where('episno','=',$request->episno)
                    ->where('deptcode','=','OT');

        DB::table('hisdb.queue')
            ->where('compcode',session('compcode'))
            ->where('mrn',$request->mrn)
            ->where('episno',$request->episno)
            ->where('deptcode','ALL')
            ->update([
                'bed5' => '2'
            ]);

        if(!$queue->exists()){
            DB::table('hisdb.queue') 
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'deptcode' =>'OT',
                    'epistycode' => 'IP',
                    'chggroup' => 'IP',
                    'reg_date' => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'bed5' => '2',
                ]);
        }
    }
    
    public function get_table_radClinic(Request $request){
        
        $pat_radiology_obj = DB::table('hisdb.pat_radiology as pr')
                            ->select('pr.compcode','pr.mrn','pr.episno','pr.iPesakit as pr_iPesakit','pr.weight as rad_weight','pr.pt_condition','pr.LMP','pr.xray','pr.xray_date','pr.xray_remark','pr.mri','pr.mri_date','pr.mri_remark','pr.angio','pr.angio_date','pr.angio_remark','pr.ultrasound','pr.ultrasound_date','pr.ultrasound_remark','pr.ct','pr.ct_date','pr.ct_remark','pr.fluroscopy','pr.fluroscopy_date','pr.fluroscopy_remark','pr.mammogram','pr.mammogram_date','pr.mammogram_remark','pr.bmd','pr.bmd_date','pr.bmd_remark','pr.clinicaldata','pr.doctorname as radClinic_doctorname','pr.rad_note','pr.radiologist as radClinic_radiologist','pr.adduser','pr.adddate','pr.upduser','pr.upddate','pr.lastuser as radClinic_lastuser','pr.lastupdate','pr.computerid')
                            // ->leftJoin('nursing.nursassessment as na', function ($join) use ($request){
                            //     $join = $join->on('na.mrn', '=', 'pr.mrn')
                            //                 ->on('na.episno', '=', 'pr.episno')
                            //                 ->where('na.compcode','=',session('compcode'));
                            // })
                            // ->leftJoin('nursing.nurshistory as nh', function ($join) use ($request){
                            //     $join = $join->on('nh.mrn', '=', 'pr.mrn')
                            //                 ->where('nh.compcode','=',session('compcode'));
                            // })
                            ->where('pr.compcode','=',session('compcode'))
                            ->where('pr.mrn','=',$request->mrn)
                            ->where('pr.episno','=',$request->episno);
        
        $episode = DB::table('hisdb.episode')
                    ->where('compcode',session('compcode'))
                    ->where('mrn','=',$request->mrn)
                    ->where('episno','=',$request->episno);
        
        // if(!empty($request->recorddate) && $request->recorddate != '-'){
        //     $pathealth_obj = DB::table('hisdb.pathealth')
        //                     ->select('weight')
        //                     ->where('compcode','=',session('compcode'))
        //                     ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('Y-m-d'))
        //                     ->where('recordtime','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('H:i:s'))
        //                     ->where('mrn','=',$request->mrn)
        //                     ->where('episno','=',$request->episno);
        // }
        
        $pathistory_obj = DB::table('hisdb.pathistory')
                        ->select('allergyh')
                        ->where('compcode','=',session('compcode'))
                        // ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate))
                        ->where('mrn','=',$request->mrn);
        
        // $nursassessment_obj = DB::table('nursing.nursassessment')
        //                     ->select('vs_weight')
        //                     ->where('compcode','=',session('compcode'))
        //                     ->where('mrn','=',$request->mrn)
        //                     ->where('episno','=',$request->episno);
        
        $patmast_obj = DB::table('hisdb.pat_mast')
                        ->select('iPesakit','Sex')
                        ->where('compcode',session('compcode'))
                        ->where('mrn','=',$request->mrn);
        
        $responce = new stdClass();
        
        if($pat_radiology_obj->exists()){
            $pat_radiology_obj = $pat_radiology_obj->first();
            $responce->pat_radiology = $pat_radiology_obj;
        }else{
            $pat_mast = $patmast_obj->first();

            $pat_mast->sex_radClinic = $pat_mast->Sex;
            $responce->pat_radiology_default = $pat_mast;
        }
        
        if($episode->exists()){
            $episode = $episode->first();
            if($episode->newcaseP == 1 || $episode->followupP == 1){
                // $pregnant = 1;
                $responce->pregnant = 1;
            }else{
                // $pregnant = 0;
                $responce->pregnant = 0;
            }
        }
        
        // if(!empty($request->recorddate) && $request->recorddate != '-'){
        //     if($pathealth_obj->exists()){
        //         $pathealth_obj = $pathealth_obj->first();
                
        //         $rad_weight = $pathealth_obj->weight;
        //         $responce->rad_weight = $rad_weight;
        //     }
        // }
        
        if($pathistory_obj->exists()){
            $pathistory_obj = $pathistory_obj->first();
            
            $rad_allergy = $pathistory_obj->allergyh;
            $responce->rad_allergy = $rad_allergy;
        }
        
        // if($nursassessment_obj->exists()){
        //     $nursassessment_obj = $nursassessment_obj->first();
            
        //     $rad_weight = $nursassessment_obj->vs_weight;
        //     $responce->rad_weight = $rad_weight;
        // }
        
        if($patmast_obj->exists()){
            $patmast_obj = $patmast_obj->first();
            
            $iPesakit = $patmast_obj->iPesakit;
            $responce->iPesakit = $iPesakit;
        }
        
        return json_encode($responce);  
    }
    
    public function get_table_labClinic(Request $request){
        
        $pat_laboratory_obj = DB::table('hisdb.pat_laboratory as lab')
                            ->select('lab.compcode','lab.mrn','lab.episno','lab.adddate','lab.addtime','lab.labno','lab.status','lab.history','lab.clinicfinds','lab.diagnosis','lab.lastdosedate','lab.lastdosetime','lab.specimenty','lab.specimentytxt','lab.collectedby','lab.specimendate','lab.specimentime','lab.fasting','lab.pregnant','lab.gestationweek')
                            ->where('lab.compcode','=',session('compcode'))
                            ->where('lab.mrn','=',$request->mrn)
                            ->where('lab.episno','=',$request->episno)
                            ->where('lab.idno','=',$request->idno);

        $responce = new stdClass();
        if($pat_laboratory_obj->exists()){
            $pat_laboratory_obj = $pat_laboratory_obj->first();
            $responce->pat_laboratory = $pat_laboratory_obj;
        }else{
            $responce->pat_laboratory_default = [];
        }
        
        return json_encode($responce);  
    }

    public function get_datatable_labClinic(Request $request){
        $responce = new stdClass();
        
        $pat_laboratory_obj = DB::table('hisdb.pat_laboratory as lab')
                            ->select('lab.idno','lab.compcode','lab.mrn','lab.episno','lab.adddate','lab.addtime','lab.labno','lab.status','lab.history','lab.clinicfinds','lab.diagnosis','lab.lastdosedate','lab.lastdosetime','lab.specimenty','lab.specimentytxt','lab.collectedby','lab.specimendate','lab.specimentime','lab.fasting','lab.pregnant','lab.gestationweek')
                            ->where('lab.compcode','=',session('compcode'))
                            ->where('lab.mrn','=',$request->mrn)
                            ->where('lab.episno','=',$request->episno)
                            ->orderBy('lab.idno', 'desc');
        
        if($pat_laboratory_obj->exists()){
            $pat_laboratory_obj = $pat_laboratory_obj->get();
            
            $data = [];
            
            foreach($pat_laboratory_obj as $key => $value){
                if(!empty($value->adddate)){
                    $date['date'] =  Carbon::createFromFormat('Y-m-d', $value->adddate)->format('d-m-Y').' '.Carbon::createFromFormat('H:i:s', $value->addtime)->format('g:i A');
                }else{
                    $date['date'] =  '-';
                }
                $date['idno'] = $value->idno;
                $date['mrn'] = $value->mrn;
                $date['episno'] = $value->episno;
                $date['adddate'] = $value->adddate;
                $date['addtime'] = $value->addtime;
                
                array_push($data,$date);
            }
            
            $responce->data = $data;
        }else{
            $responce->data = [];
        }
        
        return json_encode($responce);  
    }
    
    public function add_mri(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            // $pathealth = DB::table('hisdb.pathealth')
            //             ->where('mrn','=',$request->mrn)
            //             ->where('episno','=',$request->episno)
            //             ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('Y-m-d'))
            //             ->where('recordtime','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('H:i:s'))
            //             ->where('compcode','=',session('compcode'));
            
            // if($pathealth->exists()){
            //     $pathealth
            //         ->update([
            //             'weight' => $request->mri_weight,
            //             'lastuser'  => session('username'),
            //             'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //         ]);
            // }
            
            $nursassessment = DB::table('nursing.nursassessment')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($nursassessment->exists()){
                $nursassessment
                    ->update([
                        'vs_weight' => $request->mri_weight,
                        'lastuser'  => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    ]);
            }
            
            $pat_mri = DB::table('hisdb.pat_mri')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));
            
            if($pat_mri->exists()){
                $pat_mri
                    ->update([
                        'weight' => $request->mri_weight,
                        'entereddate' => $request->mri_entereddate,
                        'cardiacpacemaker' => $request->cardiacpacemaker,
                        'pros_valve' => $request->pros_valve,
                        'prosvalve_rmk' => $request->prosvalve_rmk,
                        'intraocular' => $request->intraocular,
                        'cochlear_imp' => $request->cochlear_imp,
                        'neurotransm' => $request->neurotransm,
                        'bonegrowth' => $request->bonegrowth,
                        'druginfuse' => $request->druginfuse,
                        'surg_clips' => $request->surg_clips,
                        'jointlimb_pros' => $request->jointlimb_pros,
                        'shrapnel' => $request->shrapnel,
                        'oper_3mth' => $request->oper_3mth,
                        'oper3mth_remark' => $request->oper3mth_remark,
                        'prev_mri' => $request->prev_mri,
                        'claustrophobia' => $request->claustrophobia,
                        'dental_imp' => $request->dental_imp,
                        'frmgnetic_imp' => $request->frmgnetic_imp,
                        'pregnancy' => $request->pregnancy,
                        'allergy_drug' => $request->allergy_drug,
                        'bloodurea' => $request->bloodurea,
                        'serum_creatinine' => $request->serum_creatinine,
                        'doctorname' => strtoupper($request->mri_doctorname),
                        'radiologist' => strtoupper($request->mri_radiologist),
                        'radiographer' => strtoupper($request->radiographer),
                        // 'staffnurse' => $request->staffnurse,
                        'upduser'  => strtoupper($request->mri_lastuser),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => strtoupper($request->mri_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_mri')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'weight' => $request->mri_weight,
                        'entereddate' => $request->mri_entereddate,
                        'cardiacpacemaker' => $request->cardiacpacemaker,
                        'pros_valve' => $request->pros_valve,
                        'prosvalve_rmk' => $request->prosvalve_rmk,
                        'intraocular' => $request->intraocular,
                        'cochlear_imp' => $request->cochlear_imp,
                        'neurotransm' => $request->neurotransm,
                        'bonegrowth' => $request->bonegrowth,
                        'druginfuse' => $request->druginfuse,
                        'surg_clips' => $request->surg_clips,
                        'jointlimb_pros' => $request->jointlimb_pros,
                        'shrapnel' => $request->shrapnel,
                        'oper_3mth' => $request->oper_3mth,
                        'oper3mth_remark' => $request->oper3mth_remark,
                        'prev_mri' => $request->prev_mri,
                        'claustrophobia' => $request->claustrophobia,
                        'dental_imp' => $request->dental_imp,
                        'frmgnetic_imp' => $request->frmgnetic_imp,
                        'pregnancy' => $request->pregnancy,
                        'allergy_drug' => $request->allergy_drug,
                        'bloodurea' => $request->bloodurea,
                        'serum_creatinine' => $request->serum_creatinine,
                        'doctorname' => strtoupper($request->mri_doctorname),
                        'radiologist' => strtoupper($request->mri_radiologist),
                        'radiographer' => strtoupper($request->radiographer),
                        // 'staffnurse' => $request->staffnurse,
                        'adduser'  => strtoupper($request->mri_lastuser),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => strtoupper($request->mri_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            DB::table('hisdb.episode')
                ->where('mrn','=',$request->mrn)
                ->where('episno','=',$request->episno)
                ->where('compcode','=',session('compcode'))
                ->update([
                    'reff_rad' => '1',
                    'lastuser'  => strtoupper($request->mri_lastuser),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function edit_mri(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            // $pathealth = DB::table('hisdb.pathealth')
            //             ->where('mrn','=',$request->mrn)
            //             ->where('episno','=',$request->episno)
            //             ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('Y-m-d'))
            //             ->where('recordtime','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('H:i:s'))
            //             ->where('compcode','=',session('compcode'));
            
            // if($pathealth->exists()){
            //     $pathealth
            //         ->update([
            //             'weight' => $request->mri_weight,
            //             'lastuser'  => session('username'),
            //             'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
            //         ]);
            // }
            
            $nursassessment = DB::table('nursing.nursassessment')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($nursassessment->exists()){
                $nursassessment
                    ->update([
                        'vs_weight' => $request->mri_weight,
                        'lastuser'  => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    ]);
            }
            
            $pat_mri = DB::table('hisdb.pat_mri')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));
            
            if($pat_mri->exists()){
                $pat_mri
                    ->update([
                        'weight' => $request->mri_weight,
                        'entereddate' => $request->mri_entereddate,
                        'cardiacpacemaker' => $request->cardiacpacemaker,
                        'pros_valve' => $request->pros_valve,
                        'prosvalve_rmk' => $request->prosvalve_rmk,
                        'intraocular' => $request->intraocular,
                        'cochlear_imp' => $request->cochlear_imp,
                        'neurotransm' => $request->neurotransm,
                        'bonegrowth' => $request->bonegrowth,
                        'druginfuse' => $request->druginfuse,
                        'surg_clips' => $request->surg_clips,
                        'jointlimb_pros' => $request->jointlimb_pros,
                        'shrapnel' => $request->shrapnel,
                        'oper_3mth' => $request->oper_3mth,
                        'oper3mth_remark' => $request->oper3mth_remark,
                        'prev_mri' => $request->prev_mri,
                        'claustrophobia' => $request->claustrophobia,
                        'dental_imp' => $request->dental_imp,
                        'frmgnetic_imp' => $request->frmgnetic_imp,
                        'pregnancy' => $request->pregnancy,
                        'allergy_drug' => $request->allergy_drug,
                        'bloodurea' => $request->bloodurea,
                        'serum_creatinine' => $request->serum_creatinine,
                        'doctorname' => strtoupper($request->mri_doctorname),
                        'radiologist' => strtoupper($request->mri_radiologist),
                        'radiographer' => strtoupper($request->radiographer),
                        // 'staffnurse' => $request->staffnurse,
                        'upduser'  => strtoupper($request->mri_lastuser),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => strtoupper($request->mri_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_mri')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'weight' => $request->mri_weight,
                        'entereddate' => $request->mri_entereddate,
                        'cardiacpacemaker' => $request->cardiacpacemaker,
                        'pros_valve' => $request->pros_valve,
                        'prosvalve_rmk' => $request->prosvalve_rmk,
                        'intraocular' => $request->intraocular,
                        'cochlear_imp' => $request->cochlear_imp,
                        'neurotransm' => $request->neurotransm,
                        'bonegrowth' => $request->bonegrowth,
                        'druginfuse' => $request->druginfuse,
                        'surg_clips' => $request->surg_clips,
                        'jointlimb_pros' => $request->jointlimb_pros,
                        'shrapnel' => $request->shrapnel,
                        'oper_3mth' => $request->oper_3mth,
                        'oper3mth_remark' => $request->oper3mth_remark,
                        'prev_mri' => $request->prev_mri,
                        'claustrophobia' => $request->claustrophobia,
                        'dental_imp' => $request->dental_imp,
                        'frmgnetic_imp' => $request->frmgnetic_imp,
                        'pregnancy' => $request->pregnancy,
                        'allergy_drug' => $request->allergy_drug,
                        'bloodurea' => $request->bloodurea,
                        'serum_creatinine' => $request->serum_creatinine,
                        'doctorname' => strtoupper($request->mri_doctorname),
                        'radiologist' => strtoupper($request->mri_radiologist),
                        'radiographer' => strtoupper($request->radiographer),
                        // 'staffnurse' => $request->staffnurse,
                        'adduser'  => strtoupper($request->mri_lastuser),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => strtoupper($request->mri_lastuser),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            DB::table('hisdb.episode')
                ->where('mrn','=',$request->mrn)
                ->where('episno','=',$request->episno)
                ->where('compcode','=',session('compcode'))
                ->update([
                    'reff_rad' => '1',
                    'lastuser'  => strtoupper($request->mri_lastuser),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);
            
            $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function accept_mri(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $pat_mri = DB::table('hisdb.pat_mri')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));
            
            if($pat_mri->exists()){
                $pat_mri
                    ->update([
                        'radiographer' => session('username'),
                        // 'upduser'  => session('username'),
                        // 'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        // 'lastuser' => session('username'),
                        // 'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        // 'computerid' => session('computerid'),
                    ]);
            }
            
            $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function get_table_mri(Request $request){
        
        $pat_mri_obj = DB::table('hisdb.pat_mri')
                        ->select('compcode','mrn','episno','weight as mri_weight','entereddate as mri_entereddate','cardiacpacemaker','pros_valve','prosvalve_rmk','intraocular','cochlear_imp','neurotransm','bonegrowth','druginfuse','surg_clips','jointlimb_pros','shrapnel','oper_3mth','oper3mth_remark','prev_mri','claustrophobia','dental_imp','frmgnetic_imp','pregnancy','allergy_drug','bloodurea','serum_creatinine','doctorname as mri_doctorname','radiologist as mri_radiologist','radiographer','staffnurse','adduser','adddate','upduser','upddate','lastuser as mri_lastuser','lastupdate','computerid')
                        ->where('compcode','=',session('compcode'))
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno);
        
        // if(!empty($request->recorddate) && $request->recorddate != '-'){
        //     $pathealth_obj = DB::table('hisdb.pathealth')
        //                     ->select('weight')
        //                     ->where('compcode','=',session('compcode'))
        //                     ->where('recorddate','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('Y-m-d'))
        //                     ->where('recordtime','=',Carbon::createFromFormat('d-m-Y H:i:s', $request->recorddate)->format('H:i:s'))
        //                     ->where('mrn','=',$request->mrn)
        //                     ->where('episno','=',$request->episno);
        // }
        
        // $nursassessment_obj = DB::table('nursing.nursassessment')
        //                     ->select('vs_weight')
        //                     ->where('compcode','=',session('compcode'))
        //                     ->where('mrn','=',$request->mrn)
        //                     ->where('episno','=',$request->episno);

        $pat_mast = DB::table('hisdb.pat_mast')
                        ->select('Name')
                        ->where('compcode',session('compcode'))
                        ->where('mrn',$request->mrn)
                        ->first();
        
        $responce = new stdClass();
        
        if($pat_mri_obj->exists()){
            $pat_mri_obj = $pat_mri_obj->first();
            $pat_mri_obj->mri_patientname = $pat_mast->Name;
            $responce->pat_mri = $pat_mri_obj;
        }else{

            $episode = DB::table('hisdb.episode as e')
                            ->select('doc.doctorname')
                            ->leftJoin('hisdb.doctor as doc', function($join){
                                $join = $join->where('doc.compcode','=',session('compcode'))
                                                ->on('doc.doctorcode', '=', 'e.admdoctor');
                            })
                            ->where('e.compcode',session('compcode'))
                            ->where('e.mrn',$request->mrn)
                            ->where('e.episno',$request->episno)
                            ->first();

            $responce2 = new stdClass();
            $responce2->mri_doctorname = $episode->doctorname;
            $responce2->mri_patientname = $pat_mast->Name;

            $responce->pat_mri_default = $responce2;

        }
        
        // if(!empty($request->recorddate) && $request->recorddate != '-'){
        //     if($pathealth_obj->exists()){
        //         $pathealth_obj = $pathealth_obj->first();
                
        //         $mri_weight = $pathealth_obj->weight;
        //         $responce->mri_weight = $mri_weight;
        //     }
        // }
        
        // if($nursassessment_obj->exists()){
        //     $nursassessment_obj = $nursassessment_obj->first();
            
        //     $mri_weight = $nursassessment_obj->vs_weight;
        //     $responce->mri_weight = $mri_weight;
        // }
        
        return json_encode($responce);
        
    }
    
    public function add_physio(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $pat_physio = DB::table('hisdb.pat_physio')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));
            
            if($pat_physio->exists()){
                $pat_physio
                    ->update([
                        'req_date' => $request->req_date,
                        'clinic_diag' => $request->clinic_diag,
                        'findings' => $request->findings,
                        // 'treatment' => $request->phy_treatment,
                        'tr_physio' => $request->tr_physio,
                        'tr_occuptherapy' => $request->tr_occuptherapy,
                        'tr_respiphysio' => $request->tr_respiphysio,
                        'tr_neuro' => $request->tr_neuro,
                        'tr_splint' => $request->tr_splint,
                        'tr_speech' => $request->tr_speech,
                        'remarks' => $request->remarks,
                        'doctorname' => strtoupper($request->phy_doctorname),
                        'upduser'  => session('username'),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_physio')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'req_date' => $request->req_date,
                        'clinic_diag' => $request->clinic_diag,
                        'findings' => $request->findings,
                        // 'treatment' => $request->phy_treatment,
                        'tr_physio' => $request->tr_physio,
                        'tr_occuptherapy' => $request->tr_occuptherapy,
                        'tr_respiphysio' => $request->tr_respiphysio,
                        'tr_neuro' => $request->tr_neuro,
                        'tr_splint' => $request->tr_splint,
                        'tr_speech' => $request->tr_speech,
                        'remarks' => $request->remarks,
                        'doctorname' => strtoupper($request->phy_doctorname),
                        'adduser'  => session('username'),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            DB::table('hisdb.episode')
                ->where('mrn','=',$request->mrn)
                ->where('episno','=',$request->episno)
                ->where('compcode','=',session('compcode'))
                ->update([
                    'reff_physio' => '1',
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);

            $this->transfer_to_rehab($request);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }
    
    public function edit_physio(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $pat_physio = DB::table('hisdb.pat_physio')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));
            
            if($pat_physio->exists()){
                $pat_physio
                    ->update([
                        'req_date' => $request->req_date,
                        'clinic_diag' => $request->clinic_diag,
                        'findings' => $request->findings,
                        // 'treatment' => $request->phy_treatment,
                        'tr_physio' => $request->tr_physio,
                        'tr_occuptherapy' => $request->tr_occuptherapy,
                        'tr_respiphysio' => $request->tr_respiphysio,
                        'tr_neuro' => $request->tr_neuro,
                        'tr_splint' => $request->tr_splint,
                        'tr_speech' => $request->tr_speech,
                        'remarks' => $request->remarks,
                        'doctorname' => strtoupper($request->phy_doctorname),
                        'upduser'  => session('username'),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_physio')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'req_date' => $request->req_date,
                        'clinic_diag' => $request->clinic_diag,
                        'findings' => $request->findings,
                        // 'treatment' => $request->phy_treatment,
                        'tr_physio' => $request->tr_physio,
                        'tr_occuptherapy' => $request->tr_occuptherapy,
                        'tr_respiphysio' => $request->tr_respiphysio,
                        'tr_neuro' => $request->tr_neuro,
                        'tr_splint' => $request->tr_splint,
                        'tr_speech' => $request->tr_speech,
                        'remarks' => $request->remarks,
                        'doctorname' => strtoupper($request->phy_doctorname),
                        'adduser'  => session('username'),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            DB::table('hisdb.episode')
                ->where('mrn','=',$request->mrn)
                ->where('episno','=',$request->episno)
                ->where('compcode','=',session('compcode'))
                ->update([
                    'reff_physio' => '1',
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);

            $this->transfer_to_rehab($request);
            
            // $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }
    
    public function get_table_physio(Request $request){
        
        $pat_physio_obj = DB::table('hisdb.pat_physio')
                        ->select('compcode','mrn','episno','req_date','clinic_diag','findings','treatment as phy_treatment','tr_physio','tr_occuptherapy','tr_respiphysio','tr_neuro','tr_splint','tr_speech','remarks','doctorname as phy_doctorname','adduser','adddate','upduser','upddate','lastuser as phy_lastuser','lastupdate','computerid')
                        ->where('compcode','=',session('compcode'))
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno);
        
        $responce = new stdClass();
        
        if($pat_physio_obj->exists()){
            $pat_physio_obj = $pat_physio_obj->first();
            $responce->pat_physio = $pat_physio_obj;
        }
        
        return json_encode($responce);
        
    }
    
    public function add_dressing(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            DB::table('hisdb.pat_dressing')
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'od_dressing' => $request->od_dressing,
                    'bd_dressing' => $request->bd_dressing,
                    'eod_dressing' => $request->eod_dressing,
                    'others_dressing' => $request->others_dressing,
                    'others_name' => $request->others_name,
                    'solution' => $request->solution,
                    'doctorname' => strtoupper($request->dressing_doctorname),
                    'adduser'  => session('username'),
                    'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'lastuser' => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                    'computerid' => session('computerid'),
                ]);
            
            DB::table('hisdb.episode')
                ->where('mrn','=',$request->mrn)
                ->where('episno','=',$request->episno)
                ->where('compcode','=',session('compcode'))
                ->update([
                    'reff_ed' => '1',
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function edit_dressing(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $pat_dressing = DB::table('hisdb.pat_dressing')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($pat_dressing->exists()){
                $pat_dressing
                    ->update([
                        'od_dressing' => $request->od_dressing,
                        'bd_dressing' => $request->bd_dressing,
                        'eod_dressing' => $request->eod_dressing,
                        'others_dressing' => $request->others_dressing,
                        'others_name' => $request->others_name,
                        'solution' => $request->solution,
                        'doctorname' => strtoupper($request->dressing_doctorname),
                        'upduser'  => session('username'),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_dressing')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'od_dressing' => $request->od_dressing,
                        'bd_dressing' => $request->bd_dressing,
                        'eod_dressing' => $request->eod_dressing,
                        'others_dressing' => $request->others_dressing,
                        'others_name' => $request->others_name,
                        'solution' => $request->solution,
                        'doctorname' => strtoupper($request->dressing_doctorname),
                        'adduser'  => session('username'),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            DB::table('hisdb.episode')
                ->where('mrn','=',$request->mrn)
                ->where('episno','=',$request->episno)
                ->where('compcode','=',session('compcode'))
                ->update([
                    'reff_ed' => '1',
                    'lastuser'  => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")->toDateString(),
                ]);
            
            $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function get_table_dressing(Request $request){
        
        $pat_dressing_obj = DB::table('hisdb.pat_dressing')
                            ->select('compcode','mrn','episno','od_dressing','bd_dressing','eod_dressing','others_dressing','others_name','solution','doctorname as dressing_doctorname','adduser','adddate','upduser','upddate','lastuser as dressing_lastuser','lastupdate','computerid')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);

        $pat_mast = DB::table('hisdb.pat_mast')
                            ->select('Name','Newic')
                            ->where('compcode',session('compcode'))
                            ->where('mrn',$request->mrn)
                            ->first();
        
        $responce = new stdClass();
        
        if($pat_dressing_obj->exists()){
            $pat_dressing_obj = $pat_dressing_obj->first();
            $pat_dressing_obj->dressing_patientname = $pat_mast->Name;
            $pat_dressing_obj->patientnric = $pat_mast->Newic;

            $responce->pat_dressing = $pat_dressing_obj;
        }else{

            $responce2 = new stdClass();
            $responce2->dressing_patientname = $pat_mast->Name;
            $responce2->patientnric = $pat_mast->Newic;

            $responce->pat_dressing_default = $responce2;
        }
        
        return json_encode($responce);
        
    }

    public function add_preContrast(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            DB::table('hisdb.pat_precontrastq')
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'examination' => $request->examination,
                    'hisAllergy' => $request->hisAllergy,
                    'feverAllergic' => $request->feverAllergic,
                    'prevReactContrast' => $request->prevReactContrast,
                    'prevReactDrug' => $request->prevReactDrug,
                    'asthma' => $request->asthma,
                    'heartDisease' => $request->heartDisease,
                    'veryOldYoung' => $request->veryOldYoung,
                    'poorCondition' => $request->poorCondition,
                    'dehydrated' => $request->dehydrated,
                    'seriousMedCondition' => $request->seriousMedCondition,
                    'prevContrastExam' => $request->prevContrastExam,
                    'consentProcedure' => $request->consentProcedure,
                    'LMP' => $request->LMP,
                    'renalFunction' => $request->renalFunction,
                    'docName' => $request->docName,
                    'adduser'  => session('username'),
                    'adddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser' => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'computerid' => session('computerid'),
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function edit_preContrast(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $pat_preContrast = DB::table('hisdb.pat_precontrastq')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($pat_preContrast->exists()){
                $pat_preContrast
                    ->update([
                        'examination' => $request->examination,
                        'hisAllergy' => $request->hisAllergy,
                        'feverAllergic' => $request->feverAllergic,
                        'prevReactContrast' => $request->prevReactContrast,
                        'prevReactDrug' => $request->prevReactDrug,
                        'asthma' => $request->asthma,
                        'heartDisease' => $request->heartDisease,
                        'veryOldYoung' => $request->veryOldYoung,
                        'poorCondition' => $request->poorCondition,
                        'dehydrated' => $request->dehydrated,
                        'seriousMedCondition' => $request->seriousMedCondition,
                        'prevContrastExam' => $request->prevContrastExam,
                        'consentProcedure' => $request->consentProcedure,
                        'LMP' => $request->LMP,
                        'renalFunction' => $request->renalFunction,
                        'docName' => $request->docName,
                        'upduser'  => session('username'),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'lastcomputerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_precontrastq')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'examination' => $request->examination,
                        'hisAllergy' => $request->hisAllergy,
                        'feverAllergic' => $request->feverAllergic,
                        'prevReactContrast' => $request->prevReactContrast,
                        'prevReactDrug' => $request->prevReactDrug,
                        'asthma' => $request->asthma,
                        'heartDisease' => $request->heartDisease,
                        'veryOldYoung' => $request->veryOldYoung,
                        'poorCondition' => $request->poorCondition,
                        'dehydrated' => $request->dehydrated,
                        'seriousMedCondition' => $request->seriousMedCondition,
                        'prevContrastExam' => $request->prevContrastExam,
                        'consentProcedure' => $request->consentProcedure,
                        'LMP' => $request->LMP,
                        'renalFunction' => $request->renalFunction,
                        'docName' => $request->docName,
                        'adduser'  => session('username'),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
        
    }
    
    public function get_table_preContrast(Request $request){
        
        $pat_preContrast_obj = DB::table('hisdb.pat_precontrastq')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);

        $pat_mast = DB::table('hisdb.pat_mast')
                            ->select('Newic','Name','DOB','Sex')
                            ->where('compcode',session('compcode'))
                            ->where('mrn',$request->mrn)
                            ->first();
        
        $responce = new stdClass();
        
        if($pat_preContrast_obj->exists()){

            $pat_preContrast_obj = $pat_preContrast_obj->first();
            $pat_preContrast_obj->sex_precon = $pat_mast->Sex;
            $responce->pat_preContrast = $pat_preContrast_obj;
        }else{

            $pat_mast->sex_precon = $pat_mast->Sex;
            $responce->pat_preContrast_default = $pat_mast;
        }
        
        return json_encode($responce);
        
    }

    public function add_consentForm(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            DB::table('hisdb.pat_consent')
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'guardianName' => $request->guardianName,
                    'address' => $request->address,
                    'procedureName' => $request->procedureName,
                    'guardianType' => $request->guardianType,
                    'patientName' => $request->patientName,
                    'procedureRadName' => $request->procedureRadName,
                    'doctorName' => $request->doctorName,
                    'dateConsentGuardian' => $request->dateConsentGuardian,
                    'guardianSignType' => $request->guardianSignType,
                    'guardianSign' => $request->guardianSign,
                    'relationship' => $request->relationship,
                    'guardianICNum' => $request->guardianICNum,
                    'guardianSignTypeDoc' => $request->guardianSignTypeDoc,
                    'dateConsentDoc' => $request->dateConsentDoc,
                    'doctorSign' => $request->doctorSign,
                    'adduser'  => session('username'),
                    'adddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser' => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'computerid' => session('computerid'),
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }    
    }
    
    public function edit_consentForm(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $pat_consent = DB::table('hisdb.pat_consent')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($pat_consent->exists()){
                $pat_consent
                    ->update([
                        'guardianName' => $request->guardianName,
                        'address' => $request->address,
                        'procedureName' => $request->procedureName,
                        'guardianType' => $request->guardianType,
                        'patientName' => $request->patientName,
                        'procedureRadName' => $request->procedureRadName,
                        'doctorName' => $request->doctorName,
                        'dateConsentGuardian' => $request->dateConsentGuardian,
                        'guardianSign' => $request->guardianSign,
                        'guardianSignType' => $request->guardianSignType,
                        'relationship' => $request->relationship,
                        'guardianICNum' => $request->guardianICNum,
                        'guardianSignTypeDoc' => $request->guardianSignTypeDoc,
                        'dateConsentDoc' => $request->dateConsentDoc,
                        'doctorSign' => $request->doctorSign,
                        'upduser'  => session('username'),
                        'upddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'lastcomputerid' => session('computerid'),
                    ]);
            }else{
                DB::table('hisdb.pat_consent')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'guardianName' => $request->guardianName,
                        'address' => $request->address,
                        'procedureName' => $request->procedureName,
                        'guardianType' => $request->guardianType,
                        'patientName' => $request->patientName,
                        'procedureRadName' => $request->procedureRadName,
                        'doctorName' => $request->doctorName,
                        'dateConsentGuardian' => $request->dateConsentGuardian,
                        'guardianSign' => $request->guardianSign,
                        'guardianSignType' => $request->guardianSignType,
                        'relationship' => $request->relationship,
                        'guardianICNum' => $request->guardianICNum,
                        'guardianSignTypeDoc' => $request->guardianSignTypeDoc,
                        'dateConsentDoc' => $request->dateConsentDoc,
                        'doctorSign' => $request->doctorSign,
                        'adduser'  => session('username'),
                        'adddate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'lastuser' => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                        'computerid' => session('computerid'),
                    ]);
            }
            
            $queries = DB::getQueryLog();
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }
    
    public function get_table_consentForm(Request $request){
        
        $pat_consentForm_obj = DB::table('hisdb.pat_consent')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);
        
        $responce = new stdClass();
        
        if($pat_consentForm_obj->exists()){
            $pat_consentForm_obj = $pat_consentForm_obj->first();
            $responce->pat_consentForm = $pat_consentForm_obj;
        }
        
        return json_encode($responce);
    }

    public function requestfor_iframe(Request $request){
        $mrn = ltrim($request->mrn, '0');
        $episno = $request->episno;
        $phase = $request->phase;

        if(empty($mrn) || empty($episno)){
           abort(403,'No MRN or Episno'); 
        }

        $pat_mast = DB::table('hisdb.pat_mast')
                        ->where('compcode',session('compcode'))
                        ->where('MRN',$mrn);

        if(!$pat_mast->exists()){
           abort(403,'MRN does not Exists'); 
        }

        $pat_mast_data = $pat_mast->first();

        $dob = $pat_mast_data->DOB;
        $age = Carbon::parse($dob)->age;
        $pat_mast_data->age = $age;

        $episode = DB::table('hisdb.episode as epi')
                        ->select('epi.idno','epi.compcode','epi.mrn','epi.episno','epi.admsrccode','epi.epistycode','epi.case_code','epi.ward','epi.bedtype','epi.room','epi.bed','epi.admdoctor','epi.attndoctor','epi.refdoctor','epi.prescribedays','epi.pay_type','epi.pyrmode','epi.climitauthid','epi.crnumber','epi.depositreq','epi.deposit','epi.pkgcode','epi.billtype','epi.remarks','epi.episstatus','epi.episactive','epi.adddate','epi.adduser','epi.reg_by','epi.reg_date','epi.reg_time','epi.dischargedate','epi.dischargeuser','epi.dischargetime','epi.dischargedest','epi.allocdoc','epi.allocbed','epi.allocnok','epi.allocpayer','epi.allocicd','epi.lastupdate','epi.lastuser','epi.lasttime','epi.procedure','epi.dischargediag','epi.lodgerno','epi.regdept','epi.diet1','epi.diet2','epi.diet3','epi.diet4','epi.diet5','epi.glauthid','epi.treatment','epi.diagcode','epi.complain','epi.diagfinal','epi.clinicalnote','epi.conversion','epi.newcaseP','epi.newcaseNP','epi.followupP','epi.followupNP','epi.bed2','epi.bed3','epi.bed4','epi.bed5','epi.bed6','epi.bed7','epi.bed8','epi.bed9','epi.bed10','epi.diagprov','epi.visitcase','epi.PkgAutoNo','epi.AgreementID','epi.AdminFees','epi.EDDept','epi.dischargestatus','epi.procode','epi.treatcode','epi.payer','epi.doctorstatus','epi.reff_rehab','epi.reff_physio','epi.reff_diet','epi.reff_ed','epi.reff_rad','epi.stats_rehab','epi.stats_physio','epi.stats_diet','epi.dry_weight','epi.duration_hd','epi.lastarrivaldate','epi.lastarrivaltime','epi.lastarrivalno','epi.picdoctor','epi.nurse_stat','epi.computerid','epi.patologist','epi.phyexam','epi.summary','epi.followup','epi.status_discWell','epi.status_discImproved','epi.status_discAOR','epi.status_discExpired','epi.status_discAbsconded','epi.status_discTransferred','epi.medondischg','epi.medcert','doc.doctorname')
                        ->leftJoin('hisdb.doctor as doc', function($join){
                                $join = $join->where('doc.compcode','=',session('compcode'))
                                                ->on('doc.doctorcode', '=', 'epi.admdoctor');
                            })
                        ->where('epi.compcode',session('compcode'))
                        ->where('epi.mrn',$mrn)
                        ->where('epi.episno',$episno);

        if(!$episode->exists()){
           abort(403,'Episode does not Exists'); 
        }

        $episode_data = $episode->first();
        if($episode_data->newcaseP == 1 || $episode_data->followupP == 1){
            $episode_data->pregnant = 1;
        }else{
            $episode_data->pregnant = 0;
        }

        if(empty($phase)){
           $phase = 'CLINICAL';
        }

        return view('patientcare.requestfor_iframe',compact('mrn','episno','phase','pat_mast_data','episode_data'));
    }

    public function get_table_referralLetterReqfor(Request $request){
        
        $pat_patreferral_obj = DB::table('hisdb.patreferral')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);
        
        $responce = new stdClass();
        
        if($pat_patreferral_obj->exists()){
            $pat_patreferral_obj = $pat_patreferral_obj->first();
            $responce->referralLetterReqfor = $pat_patreferral_obj;
        }else{

            $pat_mast = DB::table('hisdb.pat_mast')
                            ->select('Newic','Name','DOB','Sex')
                            ->where('compcode',session('compcode'))
                            ->where('mrn',$request->mrn)
                            ->first();

            if(!empty($pat_mast->DOB)){
                $refage = Carbon::parse($pat_mast->DOB)->age;
            }else{
                $refage = '';
            }

            $pat_mast->refnewic = $pat_mast->Newic;
            $pat_mast->refpatname = $pat_mast->Name;
            $pat_mast->refage = $refage;
            $pat_mast->refsex = $pat_mast->Sex;
            $pat_mast->refdate = Carbon::now("Asia/Kuala_Lumpur")->format('Y-m-d');
            $pat_mast->reftime = Carbon::now("Asia/Kuala_Lumpur")->format('H:i:s');
            $pat_mast->refpathist = '';
            $pat_mast->refdiag = '';
            $pat_mast->refname = '';
            $pat_mast->refdept = '';

            $pathistory_obj = DB::table('hisdb.pathistory')
                            ->select('personalh')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn);

            if($pathistory_obj->exists()){
                $pathistory_obj = $pathistory_obj->first(); 
                $pat_mast->refpathist = $pathistory_obj->personalh;
            }

            $episode_obj = DB::table('hisdb.episode')
                        ->select('diagfinal')
                        ->where('compcode','=',session('compcode'))
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno);

            if($episode_obj->exists()){
                $episode_obj = $episode_obj->first(); 
                $pat_mast->refdiag = $episode_obj->diagfinal;
            }

            $user_obj = DB::table('sysdb.users as u')
                            ->select('u.name')
                            ->where('u.compcode','=',session('compcode'))
                            ->where('u.username','=',session('username'));

            if($user_obj->exists()){
                $user_obj = $user_obj->first(); 
                $pat_mast->refname = $user_obj->name;
            }

            $dept_obj = DB::table('sysdb.department as u')
                            ->select('u.description')
                            ->where('u.compcode','=',session('compcode'))
                            ->where('u.deptcode','=',session('deptcode'));

            if($dept_obj->exists()){
                $dept_obj = $dept_obj->first(); 
                $pat_mast->refdept = $dept_obj->description;
            }

            $responce->referralLetterReqfor_default = $pat_mast;
        }
        
        $pat_patreferral_freetext_obj = DB::table('hisdb.patreferral_freetext')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);

        if($pat_patreferral_freetext_obj->exists()){
            $pat_patreferral_freetext_obj = $pat_patreferral_freetext_obj->first();
            $responce->referralLetter_freetextReqfor = $pat_patreferral_freetext_obj;
        }
        
        return json_encode($responce);
    }

    public function add_referralLetter(Request $request){
        DB::beginTransaction();
        
        try {
            
            DB::table('hisdb.patreferral')
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'adduser' => $request->adduser,
                    'adddate' => $request->adddate,
                    'computerid' => $request->computerid,
                    'refdate' => $request->refdate,
                    'reftime' => $request->reftime,
                    'refaddress' => $request->refaddress,
                    'refdoc' => $request->refdoc,
                    'reftitle' => $request->reftitle,
                    'refdiag' => $request->refdiag,
                    'refplan' => $request->refplan,
                    'refprescription' => $request->refprescription,
                    'refto' => $request->refto,
                    'reffro' => $request->reffro,
                    'refprio' => $request->refprio,
                    'refpathist' => $request->refpathist,
                    'refphyfin' => $request->refphyfin,
                    'refinvres' => $request->refinvres,
                    'reftreat' => $request->reftreat,
                    'refpurpose' => $request->refpurpose,
                    'refname' => $request->refname,
                    'refdept' => $request->refdept,
                    'refphone' => $request->refphone,
                    'reffreetxt' => $request->reffreetxt,
                    'reffno' => $request->reffno,
                    'refnewic' => $request->refnewic,
                    'refpatname' => $request->refpatname,
                    'refdocname' => $request->refdocname,
                    'refdocdept' => $request->refdocdept,
                    'refage' => $request->refage,
                    'refsex' => $request->refsex
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }
    
    public function edit_referralLetter(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $patreferral = DB::table('hisdb.patreferral')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($patreferral->exists()){
                $patreferral
                    ->update([
                        'upduser' => session('username'),
                        'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'computerid' => $request->computerid,
                        'refdate' => $request->refdate,
                        'reftime' => $request->reftime,
                        'refaddress' => $request->refaddress,
                        'refdoc' => $request->refdoc,
                        'reftitle' => $request->reftitle,
                        'refdiag' => $request->refdiag,
                        'refplan' => $request->refplan,
                        'refprescription' => $request->refprescription,
                        'refto' => $request->refto,
                        'reffro' => $request->reffro,
                        'refprio' => $request->refprio,
                        'refpathist' => $request->refpathist,
                        'refphyfin' => $request->refphyfin,
                        'refinvres' => $request->refinvres,
                        'reftreat' => $request->reftreat,
                        'refpurpose' => $request->refpurpose,
                        'refname' => $request->refname,
                        'refdept' => $request->refdept,
                        'refphone' => $request->refphone,
                        'reffreetxt' => $request->reffreetxt,
                        'reffno' => $request->reffno,
                        'refnewic' => $request->refnewic,
                        'refpatname' => $request->refpatname,
                        'refdocname' => $request->refdocname,
                        'refdocdept' => $request->refdocdept,
                        'refage' => $request->refage,
                        'refsex' => $request->refsex
                    ]);
            }else{
                DB::table('hisdb.patreferral')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'upduser' => session('username'),
                        'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'computerid' => $request->computerid,
                        'refdate' => $request->refdate,
                        'reftime' => $request->reftime,
                        'refaddress' => $request->refaddress,
                        'refdoc' => $request->refdoc,
                        'reftitle' => $request->reftitle,
                        'refdiag' => $request->refdiag,
                        'refplan' => $request->refplan,
                        'refprescription' => $request->refprescription,
                        'refto' => $request->refto,
                        'reffro' => $request->reffro,
                        'refprio' => $request->refprio,
                        'refpathist' => $request->refpathist,
                        'refphyfin' => $request->refphyfin,
                        'refinvres' => $request->refinvres,
                        'reftreat' => $request->reftreat,
                        'refpurpose' => $request->refpurpose,
                        'refname' => $request->refname,
                        'refdept' => $request->refdept,
                        'refphone' => $request->refphone,
                        'reffreetxt' => $request->reffreetxt,
                        'reffno' => $request->reffno,
                        'refnewic' => $request->refnewic,
                        'refpatname' => $request->refpatname,
                        'refdocname' => $request->refdocname,
                        'refdocdept' => $request->refdocdept,
                        'refage' => $request->refage,
                        'refsex' => $request->refsex
                    ]);
            }
            
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        } 
    }
    
    public function edit_referralLetter_freetext(Request $request){
        
        DB::beginTransaction();
        
        try {
            
            $patreferral_freetext = DB::table('hisdb.patreferral_freetext')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($patreferral_freetext->exists()){
                $patreferral_freetext
                    ->update([
                        'freetext_patref' => $request->freetext_patref,
                        'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'upduser' => session('username'),
                    ]);
            }else{
                DB::table('hisdb.patreferral_freetext')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'freetext_patref' => $request->freetext_patref,
                        'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'adduser' => session('username'),
                        'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'upduser' => session('username'),
                    ]);
            }
            
            // dump($queries);
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        } 
    }

    public function get_table_card_noninv(Request $request){
        
        $card_noninv_obj = DB::table('hisdb.card_noninv')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);
        
        $responce = new stdClass();
        
        if($card_noninv_obj->exists()){
            $card_noninv_obj = $card_noninv_obj->first();
            $responce->card_noninv_obj = $card_noninv_obj;
        }else{

            $pat_mast = DB::table('hisdb.pat_mast')
                            ->select('Newic','Name','DOB','Sex','telhp','address1','address2','address3')
                            ->where('compcode',session('compcode'))
                            ->where('mrn',$request->mrn)
                            ->first();

            if(!empty($pat_mast->DOB)){
                $age = Carbon::parse($pat_mast->DOB)->age;
            }else{
                $age = '';
            }

            $pat_mast->card_newic = $pat_mast->Newic;
            $pat_mast->card_patname = $pat_mast->Name;
            $pat_mast->card_telhp = $pat_mast->telhp;
            $pat_mast->card_age = $age;
            $pat_mast->card_sex = $pat_mast->Sex;
            $pat_mast->card_date = Carbon::now("Asia/Kuala_Lumpur")->format('Y-m-d');
            $pat_mast->card_apptdate = Carbon::now("Asia/Kuala_Lumpur")->format('Y-m-d');
            $pat_mast->card_adduser = session('username');
            $pat_mast->card_addr = $pat_mast->address1.`
            `.$pat_mast->address2.`
            `.$pat_mast->address3.`
            `;
            $pat_mast->card_docname = '';
            $pat_mast->card_wardclinic = '';

            $user_obj = DB::table('sysdb.users as u')
                            ->select('u.name')
                            ->where('u.compcode','=',session('compcode'))
                            ->where('u.username','=',session('username'));

            if($user_obj->exists()){
                $user_obj = $user_obj->first(); 
                $pat_mast->card_docname = $user_obj->name;
            }

            $dept_obj = DB::table('sysdb.department as u')
                            ->select('u.description')
                            ->where('u.compcode','=',session('compcode'))
                            ->where('u.deptcode','=',session('deptcode'));

            if($dept_obj->exists()){
                $dept_obj = $dept_obj->first(); 
                $pat_mast->card_wardclinic = $dept_obj->description;
            }

            $responce->card_noninv_obj_default = $pat_mast;
        }
        
        return json_encode($responce);
    }

    public function add_card_noninv(Request $request){
        DB::beginTransaction();
        
        try {
            
            DB::table('hisdb.card_noninv')
                ->insert([
                    'compcode' => session('compcode'),
                    'mrn' => $request->mrn,
                    'episno' => $request->episno,
                    'card_type' => $request->card_type,
                    'card_patname' => $request->card_patname,
                    'card_newic' => $request->card_newic,
                    'card_telhp' => $request->card_telhp,
                    'card_age' => $request->card_age,
                    'card_sex' => $request->card_sex,
                    'card_addr' => $request->card_addr,
                    'card_ind' => $request->card_ind,
                    'card_clindet' => $request->card_clindet,
                    'card_docname' => $request->card_docname,
                    'card_wardclinic' => $request->card_wardclinic,
                    'card_apptdate' => $request->card_apptdate,
                    'card_date' => $request->card_date,
                    'card_adduser' => $request->card_adduser,
                    'card_chkty' => $request->card_chkty,
                    'card_chkby' => $request->card_chkby,
                    'card_testapptdate' => $request->card_testapptdate,
                ]);
            
            DB::commit();
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        }
    }
    
    public function edit_card_noninv(Request $request){
        DB::beginTransaction();
        
        try {
            
            $card_noninv = DB::table('hisdb.card_noninv')
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno)
                            ->where('compcode','=',session('compcode'));
            
            if($card_noninv->exists()){
                $card_noninv
                    ->update([
                        'card_type' => $request->card_type,
                        'card_patname' => $request->card_patname,
                        'card_newic' => $request->card_newic,
                        'card_telhp' => $request->card_telhp,
                        'card_age' => $request->card_age,
                        'card_sex' => $request->card_sex,
                        'card_addr' => $request->card_addr,
                        'card_ind' => $request->card_ind,
                        'card_clindet' => $request->card_clindet,
                        'card_docname' => $request->card_docname,
                        'card_wardclinic' => $request->card_wardclinic,
                        'card_apptdate' => $request->card_apptdate,
                        'card_date' => $request->card_date,
                        'card_adduser' => $request->card_adduser,
                        'card_chkty' => $request->card_chkty,
                        'card_chkby' => $request->card_chkby,
                        'card_testapptdate' => $request->card_testapptdate,
                    ]);
            }else{
                DB::table('hisdb.card_noninv')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'card_type' => $request->card_type,
                        'card_patname' => $request->card_patname,
                        'card_newic' => $request->card_newic,
                        'card_telhp' => $request->card_telhp,
                        'card_age' => $request->card_age,
                        'card_sex' => $request->card_sex,
                        'card_addr' => $request->card_addr,
                        'card_ind' => $request->card_ind,
                        'card_clindet' => $request->card_clindet,
                        'card_docname' => $request->card_docname,
                        'card_wardclinic' => $request->card_wardclinic,
                        'card_apptdate' => $request->card_apptdate,
                        'card_date' => $request->card_date,
                        'card_adduser' => $request->card_adduser,
                        'card_chkty' => $request->card_chkty,
                        'card_chkby' => $request->card_chkby,
                        'card_testapptdate' => $request->card_testapptdate,
                    ]);
            }
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        } 
    }

    public function referralLetter_print(Request $request){
        $patreferral = DB::table('hisdb.patreferral')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));

        if(!$patreferral->exists()){
            abort(403,'Data doesnt exists'); 
        }else{
            $patreferral = $patreferral->first();
            $company = DB::table('sysdb.company')
                        ->where('compcode','=',session('compcode'))
                        ->first();
            
            return view('hisdb.radiology.referral_letter_pdfmake',compact('patreferral','company'));
        }
    }

    public function card_noninv_print(Request $request){
        $card_noninv = DB::table('hisdb.card_noninv')
                        ->where('mrn','=',$request->mrn)
                        ->where('episno','=',$request->episno)
                        ->where('compcode','=',session('compcode'));

        if(!$card_noninv->exists()){
            abort(403,'Data doesnt exists'); 
        }else{
            $card_noninv = $card_noninv->first();
            $company = DB::table('sysdb.company')
                        ->where('compcode','=',session('compcode'))
                        ->first();
            
            return view('hisdb.radiology.card_noninv_pdfmake',compact('card_noninv','company'));
        }
    }

    public function referralLetter_freetext_print(Request $request){
        $patreferral_freetext = DB::table('hisdb.patreferral_freetext')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);

        if(!$patreferral_freetext->exists()){
            abort(403,'Data doesnt exists'); 
        }else{
            $patreferral_freetext = $patreferral_freetext->first();
            $company = DB::table('sysdb.company')
                        ->where('compcode','=',session('compcode'))
                        ->first();
            
            return view('hisdb.radiology.referral_letter_freetext_pdfmake',compact('patreferral_freetext','company'));
        }
    }

    public function get_table_followupReqfor(Request $request){
        $followupReqfor_obj = DB::table('hisdb.reqfor_fup')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);
        
        $responce = new stdClass();
        
        if($followupReqfor_obj->exists()){
            $followupReqfor_obj = $followupReqfor_obj->first();
            $responce->followupReqfor_obj = $followupReqfor_obj;
        }else{
            $followupReqfor_obj_default = new stdClass();
            $followupReqfor_obj_default->remarkfup = 'FOLLOW UP';

            $responce->followupReqfor_obj_default = $followupReqfor_obj_default;
        }
        
        return json_encode($responce);
    }

    public function add_followup(Request $request){
        DB::beginTransaction();
        
        try {
            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        } 
    }
    
    public function edit_followup(Request $request){
        DB::beginTransaction();
        
        try {
            
            $reqfor_fup = DB::table('hisdb.reqfor_fup')
                            ->where('compcode','=',session('compcode'))
                            ->where('mrn','=',$request->mrn)
                            ->where('episno','=',$request->episno);

            $pat_mast = DB::table('hisdb.pat_mast')
                            ->where('compcode',session('compcode'))
                            ->where('mrn',$request->mrn)
                            ->first();
            
            if($reqfor_fup->exists()){
                $reqfor_fup
                    ->update([
                        'docnamefup' => $request->docnamefup,
                        'doctorcodefup' => $request->doctorcodefup,
                        'datefup' => $request->datefup,
                        'timefup' => $request->timefup,
                        'end_timefup' => $request->end_timefup,
                        'remarkfup' => $request->remarkfup,
                        'upduser' => session('username'),
                        'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
                    ]);
            }else{
                DB::table('hisdb.reqfor_fup')
                    ->insert([
                        'compcode' => session('compcode'),
                        'mrn' => $request->mrn,
                        'episno' => $request->episno,
                        'docnamefup' => $request->docnamefup,
                        'doctorcodefup' => $request->doctorcodefup,
                        'datefup' => $request->datefup,
                        'timefup' => $request->timefup,
                        'end_timefup' => $request->end_timefup,
                        'remarkfup' => $request->remarkfup,
                        'adduser' => session('username'),
                        'adddate' => Carbon::now("Asia/Kuala_Lumpur"),
                        'upduser' => session('username'),
                        'upddate' => Carbon::now("Asia/Kuala_Lumpur"),
                    ]);
            }

            $apptbook = DB::table('hisdb.apptbook')
                            ->where('compcode',session('compcode'))
                            ->where('mrn',$request->mrn)
                            ->where('episno',0)
                            ->whereDate('start','>=',Carbon::now("Asia/Kuala_Lumpur"));

            $doctor_case = DB::table('hisdb.doctor as d')
                            ->select('c.case_code','c.description')
                            ->where('d.compcode',session('compcode'))
                            ->where('d.doctorcode',$request->doctorcodefup)
                            ->join('hisdb.casetype as c', function ($join){
                                $join = $join->on('c.case_code', '=', 'd.disciplinecode')
                                            ->where('c.compcode','=',session('compcode'));
                            });
            if($doctor_case->exists()){
                $doctor_case = $doctor_case->first();
                $case_code = $doctor_case->case_code;
                $case_desc = $doctor_case->description;
                $case_title = strtoupper(str_pad($request->mrn, 7, "0", STR_PAD_LEFT).' - '.$pat_mast->Name.' - '.$case_desc.' - '.$pat_mast->telhp.' - '.substr(preg_replace("/\s+/", " ", $request->remarkfup), 0, 30));
            }else{
                $case_code = null;
                $case_desc = null;
                $case_title = strtoupper(str_pad($request->mrn, 7, "0", STR_PAD_LEFT).' - '.$pat_mast->Name.' - '.$pat_mast->telhp.' - '.substr(preg_replace("/\s+/", " ", $request->remarkfup), 0, 30));
            }

            if($apptbook->exists()){
                $apptbook
                    ->update([
                        'title'       => $case_title,
                        'loccode'     => $request->doctorcodefup,
                        // 'mrn'         => $request->mrn,
                        // 'episno'         => $request->mrn,
                        'icnum'       => $pat_mast->Newic,
                        'pat_name'    => strtoupper($pat_mast->Name),
                        'start'       => $request->datefup.' '.$request->timefup,
                        'end'         => $request->datefup.' '.$request->end_timefup,
                        'telno'       => $pat_mast->telh,
                        // 'apptstatus'  => $request->status,
                        'recstatus'   => 'A',
                        'telhp'       => $pat_mast->telhp,
                        'case_code'   => $case_code,
                        'case_desc'   => $case_desc,
                        'type'        => 'DOC',
                        'remarks'     => strtoupper($request->remarkfup),
                        'lastuser'    => session('username'),
                        'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur")
                    ]);

            }else{
                DB::table('hisdb.apptbook')->insert([
                    'title'       => $case_title,
                    'loccode'     => $request->doctorcodefup,
                    'icnum'       => $pat_mast->Newic,
                    'mrn'         => $request->mrn,
                    'episno'      => 0,
                    'pat_name'    => strtoupper($pat_mast->Name),
                    'start'       => $request->datefup.' '.$request->timefup,
                    'end'         => $request->datefup.' '.$request->end_timefup,
                    'telno'       => $pat_mast->telh,
                    // 'apptstatus'  => $request->status,
                    'telhp'       => $pat_mast->telhp,
                    'case_code'   => $case_code,
                    'case_desc'   => $case_desc,
                    'remarks'     => strtoupper($request->remarkfup),
                    'recstatus'   => 'A',
                    'adduser'     => session('username'),
                    'adddate'     => Carbon::now("Asia/Kuala_Lumpur"),
                    'lastuser'    => session('username'),
                    'lastupdate'  => Carbon::now("Asia/Kuala_Lumpur"),
                    'type'        => 'DOC',
                    'compcode'    => session('compcode')
                ]);
            }

            
            DB::commit();
            
            $responce = new stdClass();
            
            return json_encode($responce);
            
        } catch (\Exception $e) {
            
            DB::rollback();
            
            return response('Error DB rollback!'.$e, 500);
            
        } 
    }

    public function get_doctor_fup(Request $request){
        $table = DB::table('hisdb.apptresrc as a')
                        ->select('a.resourcecode','a.description','a.intervaltime')
                        ->where('a.compcode',session('compcode'))
                        ->where('a.TYPE','DOC')
                        ->join('hisdb.doctor AS d', function ($join) use ($request){
                            $join = $join->on('d.doctorcode', '=', 'a.resourcecode')
                                        ->where('d.compcode','=',session('compcode'));
                        });

        if(!empty($request->searchCol)){
            $table = $table->Where(function ($table) use ($request){
                    $table->Where('a.'.$request->searchCol[0],'like',$request->searchVal[0]);
            });
        }

        $paginate = $table->paginate($request->rows);

        foreach ($paginate->items() as $obj) {
            $table_session = DB::table('hisdb.apptsession')
                            ->where('compcode',session('compcode'))
                            ->where('status','True')
                            ->where('doctorcode',$obj->resourcecode);

            if($table_session->exists()){
                $obj->source = json_encode($table_session->get());
            }
        }

        $responce = new stdClass();
        $responce->page = $paginate->currentPage();
        $responce->total = $paginate->lastPage();
        $responce->records = $paginate->total();
        $responce->rows = $paginate->items();
        $responce->sql_query = $this->getQueries($table);
        
        return json_encode($responce);
    }
    
}