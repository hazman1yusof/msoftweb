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

@section('content')
    <input type="hidden" id="curr_user" value="{{ Auth::user()->username }}">
    <input type="hidden" id="user_groupid" value="{{Auth::user()->groupid}}">
    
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
                <div class="sixteen wide column centered grid">
                    <div class="inline fields">
                        <div class="field">
                            <div class="ui radio checkbox" style="padding: 10px 14px 0px 14px;">
                                <input type="radio" checked="checked" name="epistype" value="ALL" id="epistype_all">
                                <label for="epistype_all">All</label>
                            </div>
                            <div class="ui radio checkbox">
                                <input type="radio" name="epistype" value="IP" id="epistype_ip">
                                <label for="epistype_ip">In-Patient (IP)</label>
                            </div>
                            <div class="ui radio checkbox">
                                <input type="radio" name="epistype" value="OP" id="epistype_op">
                                <label for="epistype_op">Out-Patient (OP)</label>
                            </div>
                            <div class="ui radio checkbox" style="padding: 14px 14px 0px 14px;">
                                <input type="radio" name="epistype" value="DP" id="epistype_dp">
                                <label for="epistype_dp">Day Patient (DP)</label>
                            </div>
                            <div class="ui radio checkbox">
                                <input type="radio" name="epistype" value="OTC" id="epistype_otc">
                                <label for="epistype_otc">Over-the-counter (OTC)</label>
                            </div>
                        </div>
                    </div>
                </div>
               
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
                        <!-- <button id="btn_comp_pat" class="ui green icon button disabled">
                            <i class="check circle outline icon"></i>
                            <span id="spn_comp_pat">Completed</span>
                        </button>
                        <button id="btn_inpr_pat" class="ui icon button disabled">
                            <i class="hourglass half icon"></i>
                            <span id="spn_inpr_pat">Prepared</span>
                        </button> -->
                        <button id="btn_call_pat" class="ui icon button">
                            <i class="bullhorn icon"></i>
                            <span id="spn_call_pat">Call Patient</span>
                        </button>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
    
    <input id="user_dept" name="user_dept" value="{{ Auth::user()->dept }}" type="hidden">
    <input id="sel_date" name="sel_date" value="{{ \Carbon\Carbon::now()->toDateString() }}" type="hidden">
    <input id="_token" name="_token" value="{{ csrf_token() }}" type="hidden">
    <input id="csrf_token" name="csrf_token" value="{{ csrf_token() }}" type="hidden">
    
    <div class="panel panel-default" style="z-index: 100; position: relative; margin: 10px 0px 10px 0px;" id="ordcom_panel">
        @include('hisdb.ordcom.ordcom',['phase' => '2'])
    </div>
    
    @include('hisdb.pat_mgmt.pat_mgmt_iframe',['phase' => 'semantic'])
    @include('patientcare.itemselector')
@endsection

@section('css')
    <link rel="stylesheet" href="{{asset('patientcare/css/doctornote.css') }}">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@3.3.7/dist/css/bootstrap.min.css" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@3.3.7/dist/css/bootstrap-theme.min.css" crossorigin="anonymous">
    <link rel="stylesheet" type="text/css" href="{{ asset('patientcare/assets/fullcalendar-3.7.0/fullcalendar.min.css') }}">
    <link rel="stylesheet" type="text/css" href="{{ asset('patientcare/assets/trirand/css/trirand/ui.jqgrid-bootstrap.css') }}" />
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.2.13/semantic.min.css">
    <link rel="stylesheet" type="text/css" href="https://cdn.datatables.net/v/se/dt-1.11.3/datatables.min.css"/>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/latest/toastr.min.css">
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
    <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/semantic-ui/2.2.13/semantic.min.js"></script>
    <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/latest/toastr.min.js"></script>
    <script type="text/ecmascript" src="https://code.jquery.com/ui/1.12.1/jquery-ui.min.js"></script>
    <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/jquery-confirm/3.3.2/jquery-confirm.min.js"></script>
    <script type="text/ecmascript" src="{{ asset('patientcare/assets/form-validator/jquery.form-validator.min.js') }}/"></script>
    <link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />
    <script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>


    <script type="text/javascript" src="{{ asset('js/hisdb/pharmacy/pharmacyMain.js') }}"></script>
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
@endsection