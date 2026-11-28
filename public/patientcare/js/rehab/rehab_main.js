
$.jgrid.defaults.responsive = true;
$.jgrid.defaults.styleUI = 'Bootstrap';

$(document).ready(function () {
    stop_scroll_on();

    if(mr_flag == 0){
    
        $('#calendar').fullCalendar({
            // events: events,
            defaultView: 'month',
            header: {
                left: 'prev,next today',
                center: 'title',
                right: 'month,listMonth'
            },
            buttonText: {
                today: "Today"
            },
            contentHeight: "auto",
            dayClick: function (date, allDay, jsEvent, view){
                $( ".fc-bg td.fc-day" ).removeClass( "selected_day" );
                $(this).addClass( "selected_day" );
                
                urlParam.filterVal[0] = date.format('YYYY-MM-DD');
                
                $('#sel_date').val(date.format('YYYY-MM-DD'));
                refreshGrid("#jqGrid", urlParam);
            },
            eventRender: function (eventObj, $el){
                $(".fc-today-button").html('<small class="mysmall">'+moment().format('ddd')+'</small><br/><b class="myb">'+moment().format('DD')+'</b>');
                // $('div.fc-right').append('<p>sdssd</p>').insertAfter
            },
            eventAfterRender: function (event, element, view){
                let d1 = new Date(event.start.format('YYYY-MM-DD'));
                let d2 = new Date($('#sel_date').val());
                if(d1.getTime() === d2.getTime()){
                    $('#no_of_pat').text(event.title.split(" ")[0]);
                }
            },
            eventClick: function (event){
                var view = $('#calendar').fullCalendar('getView');
                if(view.type == 'listMonth'){
                    urlParam.filterVal[0] = event.start.format('YYYY-MM-DD');
                    refreshGrid("#jqGrid", urlParam);
                }
            },
            eventSources: [
                {	
                    id: 'doctornote_event',
                    url: './rehab/table',
                    type: 'GET',
                    data: {
                        type: 'apptbook',
                        action: 'doctornote_event'
                    }
                },
            ]
        });
        
        $('#refresh_main').click(function (){
            $('#calendar').fullCalendar( 'refetchEventSources', 'doctornote_event' );
            refreshGrid("#jqGrid", urlParam);
        });
        
        var urlParam = {
            action: 'get_table_doctornote',
            url: './rehab/table',
            filterVal: [moment().format("YYYY-MM-DD")]
        }
        
        var istablet = $(window).width() <= 1024;
        // istablet =  true;
        
        if(istablet){
            $('#calendar_div').hide();
            $('.if_tablet').show();
            
            $('#jqgrid_div').removeClass('eleven wide tablet eleven wide computer');
            $('#jqgrid_div').addClass('sixteen wide tablet sixteen wide computer');
            
            $('#button_calendar').calendar({
                type: 'date',
                today: true,
                onChange: function (date){
                },
                onSelect: function (date,mode){
                    let new_date = date.toISOString().split('T')[0];
                    
                    urlParam.filterVal[0] = new_date;
                    
                    $('#sel_date').val(new_date);
                    refreshGrid("#jqGrid", urlParam);
                    $('#sel_date_span').text(new_date);
                }
            });
            
            $("#jqGrid").jqGrid({
                datatype: "local",
                colModel: [
                    { label: 'MRN', name: 'MRN', width: 12, formatter: padzero, unformat: unpadzero, checked: true },
                    { label: ' ', name: 'Episno', width: 8, align: 'right', hidden: true },
                    { label: 'Time', name: 'reg_time', width: 12, formatter: timeFormatter, unformat: timeUNFormatter },
                    { label: 'Name', name: 'Name', width: 24, classes: 'wrap' },
                    { label: 'Payer', name: 'payer', width: 24, classes: 'wrap' },
                    { label: 'Dept', name: 'regdept', width: 8 },
                    { label: 'I/C', name: 'Newic', width: 18 },
                    { label: 'Rehab', name: 'reff_rehab', width: 12, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2 },
                    { label: 'Physio', name: 'reff_physio', width: 12, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2 },
                    { label: 'Diet', name: 'reff_diet', width: 8, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'ED', name: 'reff_ed', width: 8, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'RAD', name: 'reff_rad', width: 8, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'HP', name: 'telhp', width: 12, hidden: true },
                    { label: 'Sex', name: 'Sex', width: 8 },
                    { label: 'Mode', name: 'pyrmode', width: 8 },
                    { label: 'Discharge', name: 'episstatus', width: 8, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2 },
                    { label: 'Seen', name: 'doctorstatus', width: 8, formatter: formatterstatus_tick, hidden: true },
                    { label: 'idno', name: 'idno', hidden: true, key: true },
                    { label: 'DOB', name: 'DOB', hidden: true },
                    { label: 'RaceCode', name: 'RaceCode', hidden: true },
                    { label: 'raceDesc', name: 'raceDesc', hidden: true },
                    { label: 'religion', name: 'religion', hidden: true },
                    { label: 'OccupCode', name: 'OccupCode', hidden: true },
                    { label: 'Citizencode', name: 'Citizencode', hidden: true },
                    { label: 'AreaCode', name: 'AreaCode', hidden: true },
                    { label: 'stats_doctor', name: 'stats_doctor', hidden: true },
                    { label: 'stats_rehab', name: 'stats_rehab', hidden: true },
                    { label: 'stats_physio', name: 'stats_physio', hidden: true },
                    { label: 'stats_diet', name: 'stats_diet', hidden: true },
                    { label: 'doctorname', name: 'doctorname', hidden: true },
                    { label: ' ', name: ' ' ,formatter: formatter_btn, width: 70},
                ],
                autowidth: false,
                viewrecords: true,
                width: 900,
                height: 365,
                rowNum: 30,
                onSelectRow: function (rowid, selected){
                    // if(checkifedited()){
                    // 	return false;
                    // }
                    hide_all_panel();
                    $('button#timer_stop').click();
                    // urlParam_trans.mrn = selrowData('#jqGrid').MRN;
                    // urlParam_trans.episno = selrowData('#jqGrid').Episno;
                    // urlParam_trans_diet.mrn = selrowData('#jqGrid').MRN;
                    // urlParam_trans_diet.episno = selrowData('#jqGrid').Episno;
                    urlParam_trans_phys.mrn = selrowData('#jqGrid').MRN;
                    urlParam_trans_phys.episno = selrowData('#jqGrid').Episno;
                    urlParam_rof.mrn = selrowData('#jqGrid').MRN;
                    urlParam_rof.episno = selrowData('#jqGrid').Episno;
                    addmore_onadd = false;
                    addmore_onadd_phys = false;
                    addmore_onadd_diet = false;
                    // refreshGrid("#jqGrid_trans", urlParam_trans);
                    // refreshGrid("#jqGrid_trans_diet", urlParam_trans_diet);
                    // refreshGrid("#jqGrid_trans_phys", urlParam_trans_phys);
                    refreshGrid("#jqGrid_rof", urlParam_rof);
                    populate_phys(selrowData('#jqGrid'));
                    // populate_ordcom_currpt(selrowData('#jqGrid'));
                    populate_physio(selrowData('#jqGrid'));
                    populate_occupTherapy(selrowData('#jqGrid'));
                    populate_ordcom_currpt(selrowData('#jqGrid'));
                    
                    // if(selrowData('#jqGrid').e_ordercomplete){ //kalau dah completed
                    // 	$('#checkbox_completed').prop('disabled',true);
                    // 	$('#checkbox_completed').prop('checked', true);
                    // 	hide_tran_button(true);
                    // 	hide_tran_button_diet(true);
                    // 	hide_tran_button_phys(true);
                    // }else{//kalau belum completed
                    // 	$('#checkbox_completed').prop('disabled',false);
                    // 	$('#checkbox_completed').prop('checked', false);
                    // 	hide_tran_button(false);
                    // 	hide_tran_button_diet(false);
                    // 	hide_tran_button_phys(false);
                    // }
                },
                ondblClickRow: function (rowid, iRow, iCol, e){
                },
                gridComplete: function (){
                    $('.jqgridsegment').removeClass('loading');
                    // hide_tran_button(true);
                    // hide_tran_button_diet(true);
                    hide_tran_button_phys(true);
                    $('#no_of_pat').text($("#jqGrid").getGridParam("reccount"));
                    // empty_transaction();
                    // empty_transaction_diet();
                    empty_transaction_phys();
                    empty_currphys();
                    empty_physio();
                    empty_occupTherapy();
                    
                    let discharge_btn_data = $('#discharge_btn').data('idno');
                    if(discharge_btn_data == undefined || discharge_btn_data == 'none'){
                        if(!$("button#timer_play").hasClass("disabled")){
                            $("#jqGrid").setSelection($("#jqGrid").getDataIDs()[0]);
                        }
                    }else{
                        $("#jqGrid").setSelection(discharge_btn_data);
                    }
                },
            });
        }else{
            $("#jqGrid").jqGrid({
                datatype: "local",
                colModel: [
                    { label: 'MRN', name: 'MRN', width: 85, formatter: padzero, unformat: unpadzero, checked: true },
                    { label: 'Epis. No', name: 'Episno', align: 'right', hidden: true },
                    { label: 'Time', name: 'reg_time', width: 85, formatter: timeFormatter, unformat: timeUNFormatter},
                    { label: 'Name', name: 'Name', width: 150, classes: 'wrap' },
                    { label: 'Payer', name: 'payer', width: 150, classes: 'wrap', formatter: formatterpayer },
                    { label: 'Dept', name: 'regdept', width: 60 },
                    { label: 'I/C', name: 'Newic', width: 90 },
                    { label: 'Rehab', name: 'reff_rehab', width: 55, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'Physio', name: 'reff_physio', width: 55, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'Diet', name: 'reff_diet', width: 50, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'ED', name: 'reff_ed', width: 50, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'RAD', name: 'reff_rad', width: 50, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2, hidden: true },
                    { label: 'HP', name: 'telhp', width: 80 },
                    { label: 'Sex', name: 'Sex', width: 40 },
                    { label: 'Mode', name: 'pyrmode',classes: 'wrap', width: 100 },
                    { label: 'Discharge', name: 'episstatus', width: 100, formatter: formatterstatus_tick2, unformat: UNformatterstatus_tick2 },
                    { label: 'Seen', name: 'doctorstatus', formatter: formatterstatus_tick, hidden: true },
                    { label: 'idno', name: 'idno', hidden: true, key: true },
                    { label: 'DOB', name: 'DOB', hidden: true },
                    { label: 'RaceCode', name: 'RaceCode', hidden: true },
                    { label: 'raceDesc', name: 'raceDesc', hidden: true },
                    { label: 'religion', name: 'religion', hidden: true },
                    { label: 'OccupCode', name: 'OccupCode', hidden: true },
                    { label: 'Citizencode', name: 'Citizencode', hidden: true },
                    { label: 'AreaCode', name: 'AreaCode', hidden: true },
                    { label: 'stats_doctor', name: 'stats_doctor', hidden: true },
                    { label: 'stats_rehab', name: 'stats_rehab', hidden: true },
                    { label: 'stats_physio', name: 'stats_physio', hidden: true },
                    { label: 'stats_diet', name: 'stats_diet', hidden: true },
                    { label: 'doctorname', name: 'doctorname', hidden: true },
                    { label: ' ', name: ' ' ,formatter: formatter_btn, width: 70},
                ],
                autowidth: true,
                shrinkToFit: true,
                viewrecords: true,
                sortorder: "episode.reg_time",
                sortorder: "desc",
                width: 1030,
                height: 365,
                rowNum: 30,
                onSelectRow: function (rowid, selected){
                    // if(checkifedited()){
                    // 	return false;
                    // }
                    // empty_userfile();
                    hide_all_panel();
                    $('button#timer_stop').click();
                    $('#rehabMain_tab .top.menu .item').tab('change tab','rehabilitation');
                    // urlParam_trans.mrn = selrowData('#jqGrid').MRN;
                    // urlParam_trans.episno = selrowData('#jqGrid').Episno;
                    // urlParam_trans_diet.mrn = selrowData('#jqGrid').MRN;
                    // urlParam_trans_diet.episno = selrowData('#jqGrid').Episno;
                    urlParam_trans_phys.mrn = selrowData('#jqGrid').MRN;
                    urlParam_trans_phys.episno = selrowData('#jqGrid').Episno;
                    addmore_onadd = false;
                    addmore_onadd_phys = false;
                    addmore_onadd_diet = false;
                    // refreshGrid("#jqGrid_trans", urlParam_trans);
                    // refreshGrid("#jqGrid_trans_diet", urlParam_trans_diet);
                    // refreshGrid("#jqGrid_trans_phys", urlParam_trans_phys);
                    populate_rehabMain(selrowData('#jqGrid'));
                    populate_phys(selrowData('#jqGrid'));
                    // populate_ordcom_currpt(selrowData('#jqGrid'));
                    populate_physio(selrowData('#jqGrid'));
                    populate_occupTherapy(selrowData('#jqGrid'));
                    populate_ordcom_currpt(selrowData('#jqGrid'));

                    // if(selrowData('#jqGrid').e_ordercomplete){ //kalau dah completed
                    // 	$('#checkbox_completed').prop('disabled',true);
                    // 	$('#checkbox_completed').prop('checked', true);
                    // }else{//kalau belum completed
                    // 	$('#checkbox_completed').prop('disabled',false);
                    // 	$('#checkbox_completed').prop('checked', false);
                    // }
                    
                    // to load first tab
                    var urlparam_tbl_phys_ncase = {
                        action: 'get_datetime_phys_ncase',
                        mrn: $("#mrn_rehabMain").val(),
                        episno: $("#episno_rehabMain").val()
                    }
                    
                    tbl_phys_ncase_date.ajax.url("./ptcare_phys/table?"+$.param(urlparam_tbl_phys_ncase)).load(function (data){
                        emptyFormdata_div("#formphys_ncase",['#mrn_rehabMain','#episno_rehabMain']);
                        $('#tbl_phys_ncase_date tbody tr:eq(0)').click(); // to select first row
                    });
                    
                    // $('#tbl_phys_ncase_date').DataTable().ajax.reload();
                    getdata_physio();
                },
                ondblClickRow: function (rowid, iRow, iCol, e){
                },
                gridComplete: function (){
                    $("#jqGrid").jqGrid('setGridWidth', Math.floor($("#jqgrid_c")[0].offsetWidth - $("#jqgrid_c")[0].offsetLeft)-5);
                    $('.jqgridsegment').removeClass('loading');
                    // hide_tran_button(true);
                    // hide_tran_button_diet(true);
                    hide_tran_button_phys(true);
                    $('#no_of_pat').text($("#jqGrid").getGridParam("reccount"));
                    // empty_transaction();
                    // empty_transaction_diet();
                    empty_rehabMain();
                    empty_transaction_phys();
                    empty_currphys();
                    empty_physio();
                    empty_occupTherapy();
                    
                    let discharge_btn_data = $('#discharge_btn').data('idno');
                    if(discharge_btn_data == undefined || discharge_btn_data == 'none'){
                        if(!$("button#timer_play").hasClass("disabled")){
                            $("#jqGrid").setSelection($("#jqGrid").getDataIDs()[0]);
                        }
                    }else{
                        $("#jqGrid").setSelection(discharge_btn_data);
                    }
                },
            });
        }
        
        $("#jqGrid").jqGrid('setGroupHeaders', {
            useColSpanStyle: true,
            groupHeaders: [
                { startColumnName: 'reff_rehab', numberOfColumns: 2, titleText: '<em>Register Dept</em>' },
            ]
        });
        addParamField('#jqGrid',true,urlParam,['action']);
        //////////////////////////////////////////start grid pager//////////////////////////////////////////
        $("#jqGrid").jqGrid('navGrid', '#jqGridPager', {
            view: false, edit: false, add: false, del: false, search: false,
            beforeRefresh: function (){
                refreshGrid("#jqGrid", urlParam);
            },
        });
        
        function formatterstatus_tick(cellvalue, option, rowObject){
            if(cellvalue == 'SEEN'){
                return '<span class="fa fa-check" ></span>';
            }else{
                return "";
            }
        }
        
        function formatterstatus_tick2(cellvalue, option, rowObject){
            if(cellvalue == 'BILL'){
                return '<span class="fa fa-check" ></span>';
            }else if(cellvalue != null && cellvalue.toUpperCase() == 'YES'){
                return '<span class="fa fa-check" ></span>';
            }else if(cellvalue != null && cellvalue.toUpperCase() == '1'){
                return '<span class="fa fa-check" ></span>';
            }else if(cellvalue != null && cellvalue.toUpperCase() == 'DISCHARGE'){
                return '<span class="fa fa-check" ></span>';
            }else{
                return "";
            }
        }
        
        function UNformatterstatus_tick2(cellvalue, option, rowObject){
            if($(rowObject).children().length){
                return '1';
            }else{
                return "0";
            }
        }
        
        function ordercompleteFormatter(cellvalue, option, rowObject){
            if(cellvalue == '1'){
                // return '<span class="fa fa-check"></span>';
                return `<input type="checkbox" class="checkbox_completed" data-rowid="`+option.rowId+`" checked onclick="return false;">`;
            }else if(cellvalue == '0'){
                return `<input type="checkbox" class="checkbox_completed" data-rowid="`+option.rowId+`" >`;
            }
        }
        
        function ordercompleteUNFormatter(cellvalue, option, rowObject){
            return $(rowObject).children('input[type=checkbox]').is("[checked]");
        }
        
        function visiblecancel(){
            var editing = true;
            var cont = true;
            
            if($('td#jqGrid_trans_ilcancel').hasClass("ui-disabled")){
                editing = false;
            }
            
            let records = $("#jqGrid_trans").jqGrid('getGridParam', 'records');
            
            if(records == 1 && editing ){
                cont = false;
            }else if(records == 0){
                cont = false;
            }
            
            return cont
        }
        
        $('button#timer_play').click(function (){
            timer_start_tbl();
            $('button#timer_play').addClass('disabled');
            $('button#timer_stop').removeClass('disabled');
        });
        
        $('button#timer_stop').click(function (){
            timer_stop_tbl();
            $('button#timer_play').removeClass('disabled');
            $('button#timer_stop').addClass('disabled');
        });
        
        var fetch_tbl,fetch_evt;
        timer_start_tbl();
        timer_start_evt();
        
        function timer_start_tbl(){
            fetch_tbl = setInterval(function (){
                $('.jqgridsegment').addClass('loading');
                refreshGrid("#jqGrid", urlParam);
            }, 5000);
        }
        
        function timer_start_evt(){
            fetch_evt = setInterval(function (){
                $('#calendar').fullCalendar( 'refetchEventSources', 'doctornote_event' );
            }, 5000);
        }
        
        function timer_stop_tbl(){
            clearInterval(fetch_tbl);
            clearInterval(fetch_evt);
        }

    }else if(mr_flag == 1){
        $('#rehabMain_tab .top.menu .item').tab('change tab','rehabilitation');
        urlParam_trans_phys.mrn = mr_flag_lastrowdata.MRN;
        urlParam_trans_phys.episno = mr_flag_lastrowdata.Episno;
        addmore_onadd = false;
        addmore_onadd_phys = false;
        addmore_onadd_diet = false;
        populate_rehabMain(mr_flag_lastrowdata);
        populate_phys(mr_flag_lastrowdata);
        populate_physio(mr_flag_lastrowdata);
        populate_occupTherapy(mr_flag_lastrowdata);
        populate_ordcom_currpt(mr_flag_lastrowdata);
        var urlparam_tbl_phys_ncase = {
            action: 'get_datetime_phys_ncase',
            mrn: mr_flag_lastrowdata.MRN,
            episno: mr_flag_lastrowdata.Episno
        }
        
        tbl_phys_ncase_date.ajax.url("./ptcare_phys/table?"+$.param(urlparam_tbl_phys_ncase)).load(function (data){
            emptyFormdata_div("#formphys_ncase",['#mrn_rehabMain','#episno_rehabMain']);
            $('#tbl_phys_ncase_date tbody tr:eq(0)').click(); // to select first row
        });
        
        getdata_physio();
    }

    $('#btn_comp_pat').click(function(){
        var data = selrowData('#jqGrid');

        if(data.length === 0){
            alert('select Patient first');
        }else{
            comp_pat(data.MRN,data.Episno);
        }
    });

    $('#btn_inpr_pat').click(function(){
        var data = selrowData('#jqGrid');

        if(data.length === 0){
            alert('select Patient first');
        }else{
            inpr_pat(data.MRN,data.Episno);
        }
    });

    $('#btn_call_pat').click(function(){
        var data = selrowData('#jqGrid');

        if(data.length === 0){
            alert('select Patient first');
        }else{
            call_pat(data.MRN,data.Episno);
        }
    });

    $('#rehabMain_tab .top.menu .item').tab({'onVisible': function (){
        let tab = $(this).data('tab');
        // console.log(tab);
        
        switch(tab){
            case 'rehabilitation':
                var urlparam_tbl_phys_ncase = {
                    action: 'get_datetime_phys_ncase',
                    mrn: $("#mrn_rehabMain").val(),
                    episno: $("#episno_rehabMain").val()
                }
                
                tbl_phys_ncase_date.ajax.url("./ptcare_phys/table?"+$.param(urlparam_tbl_phys_ncase)).load(function (data){
                    emptyFormdata_div("#formphys_ncase",['#mrn_rehabMain','#episno_rehabMain']);
                    $('#tbl_phys_ncase_date tbody tr:eq(0)').click(); // to select first row
                });
                
                // $('#tbl_phys_ncase_date').DataTable().ajax.reload();
                getdata_physio();
                break;
            case 'neurorobotic':
                var urlparam_tbl_neurorobotic = {
                    action: 'get_datetime_neurorobotic',
                    mrn: $("#mrn_rehabMain").val(),
                    episno: $("#episno_rehabMain").val()
                }
                
                tbl_neurorobotic_date.ajax.url("./neurorobotic/table?"+$.param(urlparam_tbl_neurorobotic)).load(function (data){
                    emptyFormdata_div("#formNeurorobotic",['#mrn_rehabMain','#episno_rehabMain']);
                    $('#tbl_neurorobotic_date tbody tr:eq(0)').click(); // to select first row
                });
                
                // $('#tbl_neurorobotic_date').DataTable().ajax.reload();
                getdata_neurorobotic();
                break;
            case 'physiotherapy':
                $('#physioTabs .top.menu .item').tab('change tab','sixMinWalking');
                var urlparam_tbl_sixMinWalking = {
                    action: 'get_datetime_sixMinWalking',
                    mrn: $("#mrn_rehabMain").val(),
                    episno: $("#episno_rehabMain").val()
                }
                
                tbl_sixMinWalking_date.ajax.url("./sixMinWalking/table?"+$.param(urlparam_tbl_sixMinWalking)).load(function (data){
                    emptyFormdata_div("#formSixMinWalking",['#mrn_rehabMain','#episno_rehabMain']);
                    $('#tbl_sixMinWalking_date tbody tr:eq(0)').click(); // to select first row
                });
                
                // $('#tbl_sixMinWalking_date').DataTable().ajax.reload();
                getdata_sixMinWalking();
                break;
            case 'occupTherapy':
                $('#occupTherapy .top.menu .item').tab('change tab','notes');
                var urlparam_datetimeNotes_tbl = {
                    action: 'get_table_datetimeNotes',
                    mrn: $("#mrn_rehabMain").val(),
                    episno: $("#episno_rehabMain").val()
                }
                
                datetimeNotes_tbl.ajax.url("./occupTherapy_notes/table?"+$.param(urlparam_datetimeNotes_tbl)).load(function (data){
                    emptyFormdata_div("#formOccupTherapyUpperExtremity",['#mrn_rehabMain','#episno_rehabMain','#idno_upperExtremity','#idno_rof','#rof_impressions']);
                    $('#datetimeNotes_tbl tbody tr:eq(0)').click(); // to select first row
                });
                
                populate_notes_getdata();
                break;
            case 'speechTherapy':
                var urlparam_tbl_speechTherapy = {
                    action: 'get_datetime_speechTherapy',
                    mrn: $("#mrn_rehabMain").val(),
                    episno: $("#episno_rehabMain").val()
                }
                
                tbl_speechTherapy_date.ajax.url("./speechTherapy/table?"+$.param(urlparam_tbl_speechTherapy)).load(function (data){
                    emptyFormdata_div("#formSpeechTherapy",['#mrn_rehabMain','#episno_rehabMain']);
                    $('#tbl_speechTherapy_date tbody tr:eq(0)').click(); // to select first row
                });
                
                // $('#tbl_speechTherapy_date').DataTable().ajax.reload();
                getdata_speechTherapy();
                break;
            case 'psychotherapy':
                var urlparam_tbl_psychotherapy = {
                    action: 'get_datetime_psychotherapy',
                    mrn: $("#mrn_rehabMain").val(),
                    episno: $("#episno_rehabMain").val()
                }
                
                tbl_psychotherapy_date.ajax.url("./psychotherapy/table?"+$.param(urlparam_tbl_psychotherapy)).load(function (data){
                    emptyFormdata_div("#formPsychotherapy",['#mrn_rehabMain','#episno_rehabMain']);
                    $('#tbl_psychotherapy_date tbody tr:eq(0)').click(); // to select first row
                });
                
                // $('#tbl_psychotherapy_date').DataTable().ajax.reload();
                getdata_psychotherapy();
                break;
            case 'dietitian':
                var urlparam_tbl_dietitian = {
                    action: 'get_datetime_dietitian',
                    mrn: $("#mrn_rehabMain").val(),
                    episno: $("#episno_rehabMain").val()
                }
                
                tbl_dietitian_date.ajax.url("./dietitian/table?"+$.param(urlparam_tbl_dietitian)).load(function (data){
                    emptyFormdata_div("#formDietitian",['#mrn_rehabMain','#episno_rehabMain']);
                    $('#tbl_dietitian_date tbody tr:eq(0)').click(); // to select first row
                });
                
                // $('#tbl_dietitian_date').DataTable().ajax.reload();
                getdata_dietitian();
                break;
        }
    }});
    
    function ordercompleteInit(){
        $('input[type=checkbox].checkbox_completed').on('change',function (e){
            let cont = visiblecancel();
            
            if(cont ==  false){
                $.alert({
                    title: 'Alert',
                    content: 'Please enter charges',
                });
                $(this).prop('checked', false);
            }else{
                let self = this;
                let rowid = $(this).data('rowid');
                let rowdata = $('#jqGrid').jqGrid ('getRowData', rowid);
                
                $.confirm({
                    title: 'Confirm',
                    content: 'Do you want to complete all entries?',
                    buttons: {
                        Yes: {
                            btnClass: 'btn-blue',
                            action: function (){
                                var param = {
                                    _token: $("#_token").val(),
                                    action: 'change_status',
                                    mrn: rowdata.mrn,
                                    episno: rowdata.episno,
                                }
                                
                                $.post("./ptcare_change_status?"+$.param(param),{}, function (data){
                                    if(data.success == 'success'){
                                        toastr.success('Patient status completed',{timeOut: 1000})
                                        refreshGrid("#jqGrid", urlParam);
                                    }
                                },'json');
                            }
                        },
                        No: {
                            action: function (){
                                $(self).prop('checked', false);
                            },
                        }
                    }
                });
            }
        });
    }
    
    function checkifedited(){
        if(!$('#save_doctorNote').is(':disabled')){
            if(!$('#tab_doctornote').hasClass('in')){
                $('#toggle_doctornote').click();
            }
            gotobtm("#tab_doctornote",'#save_doctorNote','#cancel_doctorNote');
        }else if(!$('#save_dieteticCareNotes').is(':disabled')){
            if(!$('#tab_diet').hasClass('in')){
                $('#toggle_diet').click();
            }
            gotobtm("#tab_diet",'#save_diet','#cancel_diet');
        }else if(!$('#save_phys_ncase').is(':disabled')){
            if(!$('#tab_phys').hasClass('in')){
                $('#toggle_phys').click();
            }
            gotobtm("#save_phys_ncase",'#save_phys_ncase','#cancel_phys_ncase');
        }else{
            return false;
        }
        return true;
    }
    
    function gotobtm(tab,save,cancel){
        SmoothScrollTo(tab, 300, function (){
            $.confirm({
                closeIcon: true,
                title: 'Confirm',
                content: 'Do you wish to save or cancel your changes?',
                buttons: {
                    Save: {
                        btnClass: 'btn-green',
                        action: function (){
                            $(save).click();
                        }
                    },
                    Cancel: {
                        action: function (){
                            $(cancel).click();
                        },
                    },
                }
            });
        });
    }
    
    // user_groupid();
    function user_groupid(){
        var groupid = $('#user_groupid').val().toUpperCase();
        
        $('#btn_grp_edit_doctorNote, #btn_grp_edit_phys, #btn_grp_edit_phys_ncase, #btn_grp_edit_dieteticCareNotes, #btn_grp_edit_dieteticCareNotes_fup').hide();
        switch(groupid){
            case 'DOCTOR':
                $('#btn_grp_edit_doctorNote').show();
                break;
            case 'PHYSIOTERAPHY':
                // $('#btn_grp_edit_phys').show();
                $('#btn_grp_edit_phys_ncase').show();
                break;
            case 'REHABILITATION':
                $('#btn_grp_edit_phys_ncase').show();
                break;
            case 'DIETICIAN':
                $('#btn_grp_edit_dieteticCareNotes, #btn_grp_edit_dieteticCareNotes_fup').show();
                break;
            default:
                // code block
        }
    }
});

function check_if_user_selected(){
    let selrow = $("#jqGrid").jqGrid ('getGridParam', 'selrow');
    if(selrow == null || selrow == undefined){
        alert('Select a patient first!');
        return false;
    }
}

function stop_scroll_on(){
    $('div.paneldiv').on('mouseenter',function (){
        let parentdiv = $(this).parent('div.panel-collapse').attr('id');
        switch(parentdiv){
            case 'jqGrid_ordcom_panel': SmoothScrollTo('#'+parentdiv, 300,70);break;
            default : SmoothScrollTo('#'+parentdiv, 300);break;
        }
        
        $('body').addClass('stop-scrolling');
    });
    
    $('div.paneldiv').on('mouseleave',function (){
        $('body').removeClass('stop-scrolling')
    });
}

function formatterpayer(cellvalue, option, rowObject){
    return cellvalue.replace(/'/g,'');
}

$('#tab_rehabMain').on('shown.bs.collapse', function (){
    SmoothScrollTo('#rehabMain_panel', 300,50);
});

function comp_pat(mrn,episno){
    var param={
        action:'comp_pat',
        url: './rehab/table',
        mrn: mrn,
        episno: episno
    }
    $.get( param.url+"?"+$.param(param), function( data ) {
        
    },'json').done(function(data) {
        // $('#btn_inpr_pat').removeClass('disabled');
        $('#btn_comp_pat').addClass('disabled');

        alert('Patient Completed!');

        hide_allbtn(true);
    });
}

function inpr_pat(mrn,episno){
    var param={
        action:'inpr_pat',
        url: './rehab/table',
        mrn: mrn,
        episno: episno
    }
    $.get( param.url+"?"+$.param(param), function( data ) {
        
    },'json').done(function(data) {
        // $('#btn_inpr_pat').addClass('disabled');
        $('#btn_comp_pat').removeClass('disabled');

        hide_allbtn(false);
    });
}

function call_pat(mrn,episno){
    var param={
        action:'call_pat',
        url: './rehab/table',
        mrn: mrn,
        episno: episno
    }
    $.get( param.url+"?"+$.param(param), function( data ) {
        
    },'json').done(function(data) {
        // $('#btn_inpr_pat').removeClass('disabled');
        $('#btn_comp_pat').addClass('disabled');

        hide_allbtn(true);
    });
}

function hide_all_panel(){
    $('div.panel-collapse:not(#tabBio,#tabAddr,#tabEpisode)').collapse('hide');
}

hide_allbtn(true);
function hide_allbtn(hide){
    if(hide){
        $('div.ui.small.blue.icon.buttons').hide();
        $('table.ui-pager-table').hide();
    }else{
        $('div.ui.small.blue.icon.buttons').show();
        $('table.ui-pager-table').show();
    }
}