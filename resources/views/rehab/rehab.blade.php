@extends('patientcare.layouts.main')

@section('style')
    .red.ui.right.labeled.input input{
        color: white !important;
        border-color:red !important;
        background-color:red !important;
    }
    
    .red.ui.table tr{
        color:white;
        background-color:red !important;
    }
    
    .red.ui.action.input input{
        color: white !important;
        border-color:red !important;
        background-color:red !important;
    }
    
    .yellow.ui.right.labeled.input input{
        color: black !important;
        border-color:#9e9e00 !important;
        background-color:yellow !important;
    }
    
    .yellow.ui.table tr{
        background-color:yellow !important;
    }
    
    .yellow.ui.action.input input{
        color: black !important;
        border-color:#9e9e00 !important;
        background-color:yellow !important;
    }
    
    .green.ui.right.labeled.input input{
        color: white !important;
        border-color:green !important;
        background-color:green !important;
    }
    
    .green.ui.table tr{
        color:white;
        background-color:green !important;
    }
    
    .green.ui.action.input input{
        color: white !important;
        border-color:green !important;
        background-color:green !important;
    }
@endsection

@section('header')
    <script>
        var mr_flag = {{ $mr_flag }};
        var mr_flag_mrn = {{ $mr_flag_mrn }};
        var mr_flag_episno = {{ $mr_flag_episno }};

        @if($mr_flag == 1)
            var mr_flag_lastrowdata = {
                @foreach($lastrowdata as $key => $val) 
                    '{{$key}}' :  `{!!str_replace('`', '', $val)!!}`,
                @endforeach 
            };
        @endif

    </script>
@endsection

@section('content')
    <input name="mr_flag" id="mr_flag" type="hidden" value="{{$mr_flag}}">
    <input name="mr_flag_mrn" id="mr_flag_mrn" type="hidden" value="{{$mr_flag_mrn}}">
    <input name="mr_flag_episno" id="mr_flag_episno" type="hidden" value="{{$mr_flag_episno}}">
    
    <input type="hidden" id="curr_user" value="{{ Auth::user()->username }}">
    <input type="hidden" id="user_groupid" value="{{Auth::user()->groupid}}">

    @if($mr_flag == 0)
    <div class="ui stackable two column grid">
        <div class="five wide tablet five wide computer column" id="calendar_div">
            <div class="ui orange segment" style="z-index: 100;">
                <div id="calendar"></div>
            </div>
        </div>
        
        <div class="eleven wide tablet eleven wide computer right floated column" style="margin: 0px;" id="jqgrid_div">
            <div class="ui teal segment jqgridsegment" style="padding-bottom: 40px;" id="jqgrid_c">
                <div class="if_tablet left floated" style="display: none;">
                    <div class="ui calendar" id="button_calendar">
                        <button class="ui teal mini icon button">
                            <i class="calendar alternate outline icon"></i> Select date 
                        </button><span id="sel_date_span" style="margin-left: 10px; color: teal; font-weight: 700;">{{Carbon\Carbon::now("Asia/Kuala_Lumpur")->format('d/m/Y')}}</span>
                    </div>
                </div>
                
                <h2 class="h2">Patient List</h2>
                <table id="jqGrid" class="table table-striped"></table>
                <div id="jqGridPager"></div>
                <a class="ui grey label left floated" style="margin-top: 8px;" id="refresh_main">
                    <i class="user icon"></i>
                    Patient : <span id="no_of_pat">0</span>
                </a>
                
                <div style="float: right; padding: 5px 4px 10px 10px;">
                    <div class="mini basic ui buttons">
                        <button id="timer_play" class="ui disabled icon button">
                            <i class="left play icon"></i>
                            Play
                        </button>
                        <button id="timer_stop" class="ui icon button">
                            <i class="right stop icon"></i>
                            Stop
                        </button>
                    </div>
                </div>
                
                <div style="float: right; padding: 5px 4px 10px 10px;">
                    <div class="mini ui basic buttons">
                        <button id="btn_comp_pat" class="ui green icon button disabled">
                            <i class="check circle outline icon"></i>
                            <span id="spn_comp_pat">Completed</span>
                        </button>
                        <button id="btn_inpr_pat" class="ui icon button disabled">
                            <i class="hourglass half icon"></i>
                            <span id="spn_inpr_pat">In Progress</span>
                        </button>
                        <button id="btn_call_pat" class="ui icon button">
                            <i class="bullhorn icon"></i>
                            <span id="spn_call_pat">Call Patient</span>
                        </button>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
    @elseif($mr_flag == 1)
        <div class='row' style="position: relative;margin: 0 12px 12px 12px">
            <div class="panel panel-default" style="margin-bottom: 7px;">
                <div class="panel-body" style="overflow: hidden; height: 66vh;padding: 0px;">
                    @include('hisdb.pat_mgmt.pat_mgmt_iframe',['phase' => 'mr_iframe'])
                </div>
            </div>
        </div>
    @endif
    
    <input id="user_dept" name="user_dept" value="{{ Auth::user()->dept }}" type="hidden">
    <input id="sel_date" name="sel_date" value="{{ \Carbon\Carbon::now()->toDateString() }}" type="hidden">
    <input id="_token" name="_token" value="{{ csrf_token() }}" type="hidden">
    <input id="csrf_token" name="csrf_token" value="{{ csrf_token() }}" type="hidden">
    
    <div class="panel panel-default" style="z-index: 100; position: relative; margin: 10px 0px 10px 0px;" id="rehabMain_panel">
        <div class="panel-heading clearfix collapsed" role="tab" id="toggle_rehabMain">
            <b>NAME: <span id="name_show_rehabMain"></span></b><br>
            MRN: <span id="mrn_show_rehabMain"></span>
            IC: <span id="ic_show_rehabMain"></span>
            SEX: <span id="sex_show_rehabMain"></span>
            DOB: <span id="dob_show_rehabMain"></span>
            AGE: <span id="age_show_rehabMain"></span>
            RACE: <span id="race_show_rehabMain"></span><br>
            RELIGION: <span id="religion_show_rehabMain"></span>
            OCCUPATION: <span id="occupation_show_rehabMain"></span>
            CITIZENSHIP: <span id="citizenship_show_rehabMain"></span>
            AREA: <span id="area_show_rehabMain"></span>
            
            <i class="glyphicon glyphicon-chevron-up" style="font-size: 24px; margin: 0 0 0 12px;" data-toggle="collapse" data-target="#tab_rehabMain"></i>
            <i class="glyphicon glyphicon-chevron-down" style="font-size: 24px; margin: 0 0 0 12px;" data-toggle="collapse" data-target="#tab_rehabMain"></i>
            
            <!-- <div style="position: absolute; 
                        padding: 0 0 0 0; 
                        right: 0px; 
                        top: 0px; 
                        z-index: 1000;">
                <button class="ui icon tertiary button refreshbtn_phys">
                    <i class="sync alternate icon"></i>
                </button>
            </div>
            
            <div style="position: absolute; 
                        padding: 0 0 0 0; 
                        right: 50px; 
                        top: 48px;">
                <h5><strong>Rehabilitation</strong>&nbsp;&nbsp;
                    <span class="metal"></span></h5>
            </div> -->
        </div>
        
        <div id="tab_rehabMain" class="panel-collapse collapse">
            <div class="panel-body paneldiv">
                @include('rehab.rehabMain.rehabMain')
            </div>
        </div>
    </div>

    <div class="panel panel-default" style="z-index: 100; position: relative; margin: 10px 0px 10px 0px;" id="ordcom_panel">
        @include('hisdb.ordcom.ordcom',['phase' => '2.rehab'])
    </div>
    @if($mr_flag == 0)
        @include('hisdb.pat_mgmt.pat_mgmt_iframe',['phase' => 'semantic'])
        @include('patientcare.itemselector')
    @endif
@endsection

@section('css')
    <link rel="stylesheet" href="{{asset('patientcare/css/doctornote.css') }}">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@3.3.7/dist/css/bootstrap.min.css" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@3.3.7/dist/css/bootstrap-theme.min.css" crossorigin="anonymous">
    <link rel="stylesheet" type="text/css" href="{{ asset('patientcare/assets/fullcalendar-3.7.0/fullcalendar.min.css') }}">
    <link rel="stylesheet" type="text/css" href="{{ asset('patientcare/assets/trirand/css/trirand/ui.jqgrid-bootstrap.css') }}" />
    <!-- <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.2.13/semantic.min.css"> -->
    <link rel="stylesheet" type="text/css" href="https://cdn.datatables.net/v/se/dt-1.11.3/datatables.min.css"/>
    <!-- <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/latest/toastr.min.css"> -->
    <link rel="stylesheet" type="text/css" href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css">
    <link rel="stylesheet" type="text/css" href="https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/jquery-confirm/3.3.2/jquery-confirm.min.css">
    
    <link rel="preconnect" href="https://fonts.gstatic.com">
    <link href="https://fonts.googleapis.com/css2?family=Inknut+Antiqua:wght@300;500&family=Open+Sans:wght@300;700&family=Syncopate&display=swap" rel="stylesheet">
@endsection

@section('js')
    <script type="text/javascript" src="{{ asset('js/myjs/utility.js') }}?v=1.2"></script>
    
    <script type="text/javascript" src="{{ asset('js/hisdb/pat_mgmt/pat_mgmt_main_iframe.js?v=1.1') }}"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@3.3.7/dist/js/bootstrap.min.js" crossorigin="anonymous"></script>
    <script type="text/ecmascript" src="{{ asset('patientcare/assets/trirand/i18n/grid.locale-en.js') }}"></script>
    <script type="text/ecmascript" src="{{ asset('patientcare/assets/trirand/jquery.jqGrid.min.js') }}"></script>
    <script type="text/ecmascript" src="{{ asset('patientcare/assets/fullcalendar-3.7.0/fullcalendar.min.js') }}"></script>
    <script type="text/javascript" src="https://cdn.datatables.net/v/se/dt-1.11.3/datatables.min.js"></script>
    <!-- <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.2.13/semantic.min.js"></script> -->
    <!-- <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/latest/toastr.min.js"></script> -->
    <script type="text/ecmascript" src="https://code.jquery.com/ui/1.12.1/jquery-ui.min.js"></script>
    <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/jquery-confirm/3.3.2/jquery-confirm.min.js"></script>
    <script type="text/ecmascript" src="{{ asset('patientcare/assets/form-validator/jquery.form-validator.min.js') }}/"></script>
    <link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />
    <script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
    <!-- <script type="text/javascript" src="{{ asset('patientcare/js/transaction.js') }}"></script> -->
    <!-- <script type="text/javascript" src="{{ asset('patientcare/js/transaction_diet.js') }}"></script> -->
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/rehabMain/rehabMain.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/rehab_main.js?v=1.7') }}"></script>
    
    <script type="text/javascript" src="{{ asset('patientcare/js/transaction_phys.js') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/physiotherapy/physioterapy.js?v=1.7') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/physiotherapy/physioterapy_ncase.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/physio.js?v=1.5') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/neurorobotic/neurorobotic.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/sixMinWalking.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/bergBalanceTest.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/musculoAssessment.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/posturalAssessment.js?v=1.4') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/oswestryQuest.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/cardiorespAssessment.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/neuroAssessment.js?v=1.5') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/motorScale.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/spinalCord.js?v=1.4') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/physio/physioNotes.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/occupTherapy/occupTherapy.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/occupTherapy/occupTherapy_cognitive.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/occupTherapy/occupTherapy_barthel.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/occupTherapy/occupTherapy_upperExtremity.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/occupTherapy/occupTherapy_notes.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/speechTherapy/speechTherapy.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/psychotherapy/psychotherapy.js?v=1.1') }}"></script>
    <script type="text/javascript" src="{{ asset('patientcare/js/rehab/dietitian/dietitian.js?v=1.1') }}"></script>

    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_main.js?v=1.3') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_phar.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_disp.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_lab.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_rad.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_dfee.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_phys.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_rehab.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_diet.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_oth.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/ordcom/ordcom_pkg.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/pat_mgmt/epis_payer.js?v=1.2') }}"></script>
    <script type="text/javascript" src="{{ asset('js/hisdb/pat_mgmt/epis_coverage.js?v=1.2') }}"></script>

    <script>
        $(document).ready(function () {
            $('div.bluecloudsegment div.ui.small.blue.icon.buttons').hide();
            $('table.ui-pager-table').hide();
        });
    </script>
@endsection