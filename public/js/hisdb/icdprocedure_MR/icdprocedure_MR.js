$.jgrid.defaults.responsive = true;
$.jgrid.defaults.styleUI = 'Bootstrap';
var editedRow = 0;

////////////////////////////////////parameter for jqGridFinalDiag url////////////////////////////////////
// var urlParam_FinalDiag = {
//     action: 'get_table_default',
//     url: 'util/get_table_default',
//     field: '',
//     table_name: 'hisdb.episdiag',
//     table_id: 'seq',
//     filterCol: ['mrn','episno'],
//     filterVal: ['',''],
// }

var urlParam_FinalDiag = {
    action: 'get_table_finalDiag',
    url: './icdprocedure_MR/table',
    mrn: $('#mrn_icdprocedure').val(),
    episno: $('#episno_icdprocedure').val(),
}

///////////////////////////////////parameter for jqGridExternalCause url///////////////////////////////////
// var urlParam_ExternalCause = {
//     action: 'get_table_default',
//     url: 'util/get_table_default',
//     field: '',
//     table_name: 'hisdb.episdiag',
//     table_id: 'seq',
//     filterCol: ['mrn','episno'],
//     filterVal: ['',''],
// }

var urlParam_ExternalCause = {
    action: 'get_table_externalCause',
    url: './icdprocedure_MR/table',
    mrn: $('#mrn_icdprocedure').val(),
    episno: $('#episno_icdprocedure').val(),
}

//////////////////////////////////////parameter for jqGridUnderCause url//////////////////////////////////////
// var urlParam_UnderCause = {
//     action: 'get_table_default',
//     url: 'util/get_table_default',
//     field: '',
//     table_name: 'hisdb.episdiag',
//     table_id: 'seq',
//     filterCol: ['mrn','episno'],
//     filterVal: ['',''],
// }

var urlParam_UnderCause = {
    action: 'get_table_underCause',
    url: './icdprocedure_MR/table',
    mrn: $('#mrn_icdprocedure').val(),
    episno: $('#episno_icdprocedure').val(),
}

//////////////////////////////////////parameter for jqGridProcedureIcd url//////////////////////////////////////
// var urlParam_ProcedureIcd = {
//     action: 'get_table_default',
//     url: 'util/get_table_default',
//     field: '',
//     table_name: 'hisdb.episdiag',
//     table_id: 'seq',
//     filterCol: ['mrn','episno'],
//     filterVal: ['',''],
// }

var urlParam_ProcedureIcd = {
    action: 'get_table_procedure',
    url: './icdprocedure_MR/table',
    mrn: $('#mrn_icdprocedure').val(),
    episno: $('#episno_icdprocedure').val(),
}

////////////////////////////////////////parameter for jqGridMMAGroup url////////////////////////////////////////
var urlParamMMAGroup = {
    action: 'get_table_default',
    url: 'util/get_table_default',
    field: '',
    table_name: 'hisdb.mmagroup',
    table_id: 'idno',
    filterCol: ['compcode'],
    filterVal: ['session.compcode'],
    sort_idno: true
}

////////////////////////////////////////parameter for jqGridMMAMaster url////////////////////////////////////////
// var urlParamMMAMaster = {
//     action: 'get_table_default',
//     url: 'util/get_table_default',
//     field: '',
//     table_name: 'hisdb.mmamaster',
//     table_id: 'idno',
//     filterCol: ['compcode','version','mmagroup'],
//     filterVal: ['session.compcode','ICD-9CM',''],
//     sort_idno: true
// }

var urlParamMMAMaster = {
    action: 'get_table_mmamaster',
    url: './icdprocedure_MR/table',
    mmagroupcode: '',
}

$(document).ready(function (){
    
    // $('.menu .item').tab();
    
    var fdl = new faster_detail_load();
    
    // to format number input to two decimal places (0.00)
    $(".floatNumberField").change(function (){
        $(this).val(parseFloat($(this).val()).toFixed(2));
    });
    
    // to limit to two decimal places (onkeypress)
    $(document).on('keydown', 'input[pattern]', function (e){
        var input = $(this);
        var oldVal = input.val();
        var regex = new RegExp(input.attr('pattern'), 'g');
        
        setTimeout(function (){
            var newVal = input.val();
            if(!regex.test(newVal)){
                input.val(oldVal);
            }
        }, 0);
    });
    
    $('#jqGridIcdProcedure_panel_tabs.nav-tabs a').on('shown.bs.tab', function (e){
        let type = $(this).data('type');
        let id = $(this).attr('id');
        $("#jqGridIcdProcedure_panel").data('curtype',id);
        console.log(type);
        switch(type){
            case 'FinalDiag':
                $("#jqGridFinalDiag").jqGrid('setGridWidth', Math.floor($("#jqGridFinalDiag_c")[0].offsetWidth-$("#jqGridFinalDiag_c")[0].offsetLeft-14));
                refreshGrid("#jqGridFinalDiag", urlParam_FinalDiag, 'add_FinalDiag');
                break;
            case 'ExternalCause':
                $("#jqGridExternalCause").jqGrid('setGridWidth', Math.floor($("#jqGridExternalCause_c")[0].offsetWidth-$("#jqGridExternalCause_c")[0].offsetLeft-14));
                refreshGrid("#jqGridExternalCause", urlParam_ExternalCause, 'add_ExternalCause');
                break;
            case 'UnderCause':
                $("#jqGridUnderCause").jqGrid('setGridWidth', Math.floor($("#jqGridUnderCause_c")[0].offsetWidth-$("#jqGridUnderCause_c")[0].offsetLeft-14));
                refreshGrid("#jqGridUnderCause", urlParam_UnderCause, 'add_UnderCause');
                break;
            case 'ProcedureIcd':
                $("#jqGridProcedureIcd").jqGrid('setGridWidth', Math.floor($("#jqGridProcedureIcd_c")[0].offsetWidth-$("#jqGridProcedureIcd_c")[0].offsetLeft-14));
                refreshGrid("#jqGridProcedureIcd", urlParam_ProcedureIcd, 'add_Procedure');
                break;
        }
    });
    
    //////////////////////////////////////////ICDCodeDialog starts//////////////////////////////////////////
    $("#ICDCodeDialog").dialog({
        autoOpen: false,
        width: 9/10 * $(window).width(),
        modal: true,
        open: function (){
            refreshGrid("#jqGridMMAGroup",urlParamMMAGroup);
            
            // urlParamMMAMaster.filterVal[2] = selrowData("#jqGridMMAGroup").mmagroupcode;
            // urlParamMMAMaster.mmagroupcode = selrowData("#jqGridMMAGroup").mmagroupcode;
            // refreshGrid("#jqGridMMAMaster",urlParamMMAMaster);
            
            $("#jqGridMMAGroup").jqGrid('setGridWidth', Math.floor($("#jqGridMMAGroup_c")[0].offsetWidth-$("#jqGridMMAGroup_c")[0].offsetLeft-25));
            $("#jqGridMMAMaster").jqGrid('setGridWidth', Math.floor($("#jqGridMMAMaster_c")[0].offsetWidth-$("#jqGridMMAMaster_c")[0].offsetLeft-25));
            
            populateSelect2('#jqGridMMAMaster','#searchForm');
            searchClick2('#jqGridMMAMaster','#searchForm',urlParamMMAMaster);
            parent_close_disabled(true);
        },
        close: function (event, ui){
            $('#searchForm input[name=Stext]').val('');
            parent_close_disabled(false);
        },
        buttons: [{
            text: "Cancel", click: function (){
                $(this).dialog('close');
            }
        }],
    });
    ///////////////////////////////////////////ICDCodeDialog ends///////////////////////////////////////////
    
    ////////////////////////////////////////parameter for saving url////////////////////////////////////////
    var addmore_jqgrid = {more:false,state:false,edit:false}
    
    /////////////////////////////////////////////jqGridFinalDiag/////////////////////////////////////////////
    $("#jqGridFinalDiag").jqGrid({
        datatype: "local",
        editurl: "./icdprocedure_MR/form",
        colModel: [
            { label: 'compcode', name: 'compcode', hidden: true },
            { label: 'mrn', name: 'mrn', hidden: true },
            { label: 'episno', name: 'episno', hidden: true },
            { label: 'seq', name: 'seq', width: 10, hidden: true, key: true },
            { label: 'ICD Code', name: 'icdcode', width: 50, editable: true, editoptions: { readonly: 'readonly', style: 'background-color: #e9ecef; color: #495057; cursor: not-allowed;' } },
            { label: 'Description', name: 'description', classes: 'wrap', width: 120, editable: true, edittype: "textarea", editoptions: { style: "width: -webkit-fill-available; background-color: #e9ecef; color: #495057; cursor: not-allowed;", rows: 5, readonly: 'readonly' } },
            { label: 'Entered by', name: 'adduser', width: 50, hidden: true },
            { label: 'Date', name: 'adddate', width: 50, hidden: true },
        ],
        autowidth: true,
        multiSort: true,
        sortname: 'seq',
        sortorder: 'desc',
        viewrecords: true,
        loadonce: false,
        scroll: true,
        width: 900,
        height: 200,
        rowNum: 30,
        pager: "#jqGridPagerFinalDiag",
        loadComplete: function (){
            if(addmore_jqgrid.more == true){$('#jqGridFinalDiag_iladd').click();}
            else{
                $('#jqGrid2').jqGrid ('setSelection', "1");
            }
            $('.ui-pg-button').prop('disabled',true);
            addmore_jqgrid.edit = addmore_jqgrid.more = false; // reset
        },
        ondblClickRow: function (rowid, iRow, iCol, e){
            // $("#jqGridFinalDiag_iledit").click();
        },
    });
    
    //////////////////////////////////////////////myEditOptions//////////////////////////////////////////////
    var myEditOptions_addFinalDiag = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            $("#jqGridPagerDelete_FinalDiag,#jqGridPagerRefresh_FinalDiag").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridFinalDiag_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridFinalDiag_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            // addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridFinalDiag',urlParam_FinalDiag,'add_FinalDiag');
            errorField.length = 0;
            $("#jqGridPagerDelete_FinalDiag,#jqGridPagerRefresh_FinalDiag").show();
        },
        errorfunc: function (rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridFinalDiag',urlParam_FinalDiag,'add_FinalDiag');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            if(errorField.length > 0)return false;
            
            let data = $('#jqGridFinalDiag').jqGrid('getRowData', rowid);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $('#csrf_token').val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'finalDiag_save',
                });
            $("#jqGridFinalDiag").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc : function (response){
            $("#jqGridPagerDelete_FinalDiag,#jqGridPagerRefresh_FinalDiag").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    ////////////////////////////////////////////myEditOptions_edit////////////////////////////////////////////
    var myEditOptions_editFinalDiag = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            $("#jqGridPagerDelete_FinalDiag,#jqGridPagerRefresh_FinalDiag").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridFinalDiag_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridFinalDiag_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            if(addmore_jqgrid.state == true)addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridFinalDiag',urlParam_FinalDiag,'add_FinalDiag');
            errorField.length = 0;
            $("#jqGridPagerDelete_FinalDiag,#jqGridPagerRefresh_FinalDiag").show();
        },
        errorfunc: function(rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridFinalDiag',urlParam_FinalDiag,'add_FinalDiag');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            // if(errorField.length > 0){console.log(errorField);return false;}
            
            let data = $('#jqGridFinalDiag').jqGrid('getRowData', rowid);
            // console.log(data);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $("#csrf_token").val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'finalDiag_edit',
                });
            $("#jqGridFinalDiag").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc: function (response){
            $("#jqGridPagerDelete_FinalDiag,#jqGridPagerRefresh_FinalDiag").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    ///////////////////////////////////////////jqGridPagerFinalDiag///////////////////////////////////////////
    $("#jqGridFinalDiag").inlineNav('#jqGridPagerFinalDiag', {
        add: true,
        edit: true,
        cancel: true,
        // to prevent the row being edited/added from being automatically cancelled once the user clicks another row
        restoreAfterSelect: false,
        addParams: {
            addRowParams: myEditOptions_addFinalDiag
        },
        editParams: myEditOptions_editFinalDiag
    }).jqGrid('navButtonAdd', "#jqGridPagerFinalDiag", {
        id: "jqGridPagerDelete_FinalDiag",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-trash",
        title: "Delete Selected Row",
        onClickButton: function (){
            selRowId = $("#jqGridFinalDiag").jqGrid('getGridParam', 'selrow');
            if(!selRowId){
                alert('Please select row');
            }else{
                var result = confirm("Are you sure you want to delete this row?");
                if(result == true){
                    param = {
                        _token: $("#csrf_token").val(),
                        action: 'finalDiag_del',
                        seq: selrowData('#jqGridFinalDiag').seq,
                    }
                    
                    $.post("./icdprocedure_MR/form?"+$.param(param), {oper:'del'}, function (data){
                        
                    }).fail(function (data){
                        //////////////////errorText(dialog,data.responseText);
                    }).done(function (data){
                        refreshGrid("#jqGridFinalDiag", urlParam_FinalDiag);
                    });
                }else{
                    $("#jqGridPagerDelete_FinalDiag,#jqGridPagerRefresh_FinalDiag").show();
                }
            }
        },
    }).jqGrid('navButtonAdd', "#jqGridPagerFinalDiag", {
        id: "jqGridPagerRefresh_FinalDiag",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-refresh",
        title: "Refresh Table",
        onClickButton: function (){
            refreshGrid("#jqGridFinalDiag", urlParam_FinalDiag);
        },
    });
    /////////////////////////////////////////////////end grid/////////////////////////////////////////////////
    
    ////////////////////////////////////////////jqGridExternalCause////////////////////////////////////////////
    $("#jqGridExternalCause").jqGrid({
        datatype: "local",
        editurl: "./icdprocedure_MR/form",
        colModel: [
            { label: 'compcode', name: 'compcode', hidden: true },
            { label: 'mrn', name: 'mrn', hidden: true },
            { label: 'episno', name: 'episno', hidden: true },
            { label: 'seq', name: 'seq', width: 10, hidden: true, key: true },
            { label: 'ICD Code', name: 'icdcode', width: 50, editable: true, editoptions: { readonly: 'readonly', style: 'background-color: #e9ecef; color: #495057; cursor: not-allowed;' }  },
            { label: 'Description', name: 'description', classes: 'wrap', width: 120, editable: true, edittype: "textarea", editoptions: { style: "width: -webkit-fill-available; background-color: #e9ecef; color: #495057; cursor: not-allowed;", rows: 5, readonly: 'readonly' } },
            { label: 'Entered by', name: 'adduser', width: 50, hidden: true },
            { label: 'Date', name: 'adddate', width: 50, hidden: true },
        ],
        autowidth: true,
        multiSort: true,
        sortname: 'seq',
        sortorder: 'desc',
        viewrecords: true,
        loadonce: false,
        scroll: true,
        width: 900,
        height: 200,
        rowNum: 30,
        pager: "#jqGridPagerExternalCause",
        loadComplete: function (){
            if(addmore_jqgrid.more == true){$('#jqGridExternalCause_iladd').click();}
            else{
                $('#jqGrid2').jqGrid ('setSelection', "1");
            }
            $('.ui-pg-button').prop('disabled',true);
            addmore_jqgrid.edit = addmore_jqgrid.more = false; // reset
        },
        ondblClickRow: function (rowid, iRow, iCol, e){
            // $("#jqGridExternalCause_iledit").click();
        },
    });
    
    ///////////////////////////////////////////////myEditOptions///////////////////////////////////////////////
    var myEditOptions_addExternalCause = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            $("#jqGridPagerDelete_ExternalCause,#jqGridPagerRefresh_ExternalCause").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridExternalCause_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridExternalCause_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            // addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridExternalCause',urlParam_ExternalCause,'add_ExternalCause');
            errorField.length = 0;
            $("#jqGridPagerDelete_ExternalCause,#jqGridPagerRefresh_ExternalCause").show();
        },
        errorfunc: function (rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridExternalCause',urlParam_ExternalCause,'add_ExternalCause');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            if(errorField.length > 0)return false;
            
            let data = $('#jqGridExternalCause').jqGrid('getRowData', rowid);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $('#csrf_token').val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'externalCause_save',
                });
            $("#jqGridExternalCause").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc : function (response){
            $("#jqGridPagerDelete_ExternalCause,#jqGridPagerRefresh_ExternalCause").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    /////////////////////////////////////////////myEditOptions_edit/////////////////////////////////////////////
    var myEditOptions_editExternalCause = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            $("#jqGridPagerDelete_ExternalCause,#jqGridPagerRefresh_ExternalCause").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridExternalCause_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridExternalCause_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            if(addmore_jqgrid.state == true)addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridExternalCause',urlParam_ExternalCause,'add_ExternalCause');
            errorField.length = 0;
            $("#jqGridPagerDelete_ExternalCause,#jqGridPagerRefresh_ExternalCause").show();
        },
        errorfunc: function(rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridExternalCause',urlParam_ExternalCause,'add_ExternalCause');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            // if(errorField.length > 0){console.log(errorField);return false;}
            
            let data = $('#jqGridExternalCause').jqGrid('getRowData', rowid);
            // console.log(data);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $("#csrf_token").val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'externalCause_edit',
                });
            $("#jqGridExternalCause").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc: function (response){
            $("#jqGridPagerDelete_ExternalCause,#jqGridPagerRefresh_ExternalCause").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    //////////////////////////////////////////jqGridPagerExternalCause//////////////////////////////////////////
    $("#jqGridExternalCause").inlineNav('#jqGridPagerExternalCause', {
        add: true,
        edit: true,
        cancel: true,
        // to prevent the row being edited/added from being automatically cancelled once the user clicks another row
        restoreAfterSelect: false,
        addParams: {
            addRowParams: myEditOptions_addExternalCause
        },
        editParams: myEditOptions_editExternalCause
    }).jqGrid('navButtonAdd', "#jqGridPagerExternalCause", {
        id: "jqGridPagerDelete_ExternalCause",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-trash",
        title: "Delete Selected Row",
        onClickButton: function (){
            selRowId = $("#jqGridExternalCause").jqGrid('getGridParam', 'selrow');
            if(!selRowId){
                alert('Please select row');
            }else{
                var result = confirm("Are you sure you want to delete this row?");
                if(result == true){
                    param = {
                        _token: $("#csrf_token").val(),
                        action: 'externalCause_del',
                        seq: selrowData('#jqGridExternalCause').seq,
                    }
                    
                    $.post("./icdprocedure_MR/form?"+$.param(param), {oper:'del'}, function (data){
                        
                    }).fail(function (data){
                        //////////////////errorText(dialog,data.responseText);
                    }).done(function (data){
                        refreshGrid("#jqGridExternalCause", urlParam_ExternalCause);
                    });
                }else{
                    $("#jqGridPagerDelete_ExternalCause,#jqGridPagerRefresh_ExternalCause").show();
                }
            }
        },
    }).jqGrid('navButtonAdd', "#jqGridPagerExternalCause", {
        id: "jqGridPagerRefresh_ExternalCause",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-refresh",
        title: "Refresh Table",
        onClickButton: function (){
            refreshGrid("#jqGridExternalCause", urlParam_ExternalCause);
        },
    });
    ///////////////////////////////////////////////////end grid///////////////////////////////////////////////////
    
    ///////////////////////////////////////////////jqGridUnderCause///////////////////////////////////////////////
    $("#jqGridUnderCause").jqGrid({
        datatype: "local",
        editurl: "./icdprocedure_MR/form",
        colModel: [
            { label: 'compcode', name: 'compcode', hidden: true },
            { label: 'mrn', name: 'mrn', hidden: true },
            { label: 'episno', name: 'episno', hidden: true },
            { label: 'seq', name: 'seq', width: 10, hidden: true, key: true },
            { label: 'ICD Code', name: 'icdcode', width: 50, editable: true, editoptions: { readonly: 'readonly', style: 'background-color: #e9ecef; color: #495057; cursor: not-allowed;' } },
            { label: 'Description', name: 'description', classes: 'wrap', width: 120, editable: true, edittype: "textarea", editoptions: { style: "width: -webkit-fill-available; background-color: #e9ecef; color: #495057; cursor: not-allowed;", rows: 5, readonly: 'readonly' } },
            { label: 'Entered by', name: 'adduser', width: 50, hidden: true },
            { label: 'Date', name: 'adddate', width: 50, hidden: true },
        ],
        autowidth: true,
        multiSort: true,
        sortname: 'seq',
        sortorder: 'desc',
        viewrecords: true,
        loadonce: false,
        scroll: true,
        width: 900,
        height: 200,
        rowNum: 30,
        pager: "#jqGridPagerUnderCause",
        loadComplete: function (){
            if(addmore_jqgrid.more == true){$('#jqGridUnderCause_iladd').click();}
            else{
                $('#jqGrid2').jqGrid ('setSelection', "1");
            }
            $('.ui-pg-button').prop('disabled',true);
            addmore_jqgrid.edit = addmore_jqgrid.more = false; // reset
        },
        ondblClickRow: function (rowid, iRow, iCol, e){
            // $("#jqGridUnderCause_iledit").click();
        },
    });
    
    ////////////////////////////////////////////////myEditOptions////////////////////////////////////////////////
    var myEditOptions_addUnderCause = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            $("#jqGridPagerDelete_UnderCause,#jqGridPagerRefresh_UnderCause").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridUnderCause_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridUnderCause_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            // addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridUnderCause',urlParam_UnderCause,'add_UnderCause');
            errorField.length = 0;
            $("#jqGridPagerDelete_UnderCause,#jqGridPagerRefresh_UnderCause").show();
        },
        errorfunc: function (rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridUnderCause',urlParam_UnderCause,'add_UnderCause');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            if(errorField.length > 0)return false;
            
            let data = $('#jqGridUnderCause').jqGrid('getRowData', rowid);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $('#csrf_token').val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'underCause_save',
                });
            $("#jqGridUnderCause").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc : function (response){
            $("#jqGridPagerDelete_UnderCause,#jqGridPagerRefresh_UnderCause").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    /////////////////////////////////////////////myEditOptions_edit/////////////////////////////////////////////
    var myEditOptions_editUnderCause = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            $("#jqGridPagerDelete_UnderCause,#jqGridPagerRefresh_UnderCause").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridUnderCause_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridUnderCause_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            if(addmore_jqgrid.state == true)addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridUnderCause',urlParam_UnderCause,'add_UnderCause');
            errorField.length = 0;
            $("#jqGridPagerDelete_UnderCause,#jqGridPagerRefresh_UnderCause").show();
        },
        errorfunc: function(rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridUnderCause',urlParam_UnderCause,'add_UnderCause');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            // if(errorField.length > 0){console.log(errorField);return false;}
            
            let data = $('#jqGridUnderCause').jqGrid('getRowData', rowid);
            // console.log(data);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $("#csrf_token").val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'underCause_edit',
                });
            $("#jqGridUnderCause").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc: function (response){
            $("#jqGridPagerDelete_UnderCause,#jqGridPagerRefresh_UnderCause").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    ////////////////////////////////////////////jqGridPagerUnderCause////////////////////////////////////////////
    $("#jqGridUnderCause").inlineNav('#jqGridPagerUnderCause', {
        add: true,
        edit: true,
        cancel: true,
        // to prevent the row being edited/added from being automatically cancelled once the user clicks another row
        restoreAfterSelect: false,
        addParams: {
            addRowParams: myEditOptions_addUnderCause
        },
        editParams: myEditOptions_editUnderCause
    }).jqGrid('navButtonAdd', "#jqGridPagerUnderCause", {
        id: "jqGridPagerDelete_UnderCause",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-trash",
        title: "Delete Selected Row",
        onClickButton: function (){
            selRowId = $("#jqGridUnderCause").jqGrid('getGridParam', 'selrow');
            if(!selRowId){
                alert('Please select row');
            }else{
                var result = confirm("Are you sure you want to delete this row?");
                if(result == true){
                    param = {
                        _token: $("#csrf_token").val(),
                        action: 'underCause_del',
                        seq: selrowData('#jqGridUnderCause').seq,
                    }
                    
                    $.post("./icdprocedure_MR/form?"+$.param(param), {oper:'del'}, function (data){
                        
                    }).fail(function (data){
                        //////////////////errorText(dialog,data.responseText);
                    }).done(function (data){
                        refreshGrid("#jqGridUnderCause", urlParam_UnderCause);
                    });
                }else{
                    $("#jqGridPagerDelete_UnderCause,#jqGridPagerRefresh_UnderCause").show();
                }
            }
        },
    }).jqGrid('navButtonAdd', "#jqGridPagerUnderCause", {
        id: "jqGridPagerRefresh_UnderCause",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-refresh",
        title: "Refresh Table",
        onClickButton: function (){
            refreshGrid("#jqGridUnderCause", urlParam_UnderCause);
        },
    });
    //////////////////////////////////////////////////end grid//////////////////////////////////////////////////
    
    /////////////////////////////////////////////jqGridProcedureIcd/////////////////////////////////////////////
    $("#jqGridProcedureIcd").jqGrid({
        datatype: "local",
        editurl: "./icdprocedure_MR/form",
        colModel: [
            { label: 'compcode', name: 'compcode', hidden: true },
            { label: 'mrn', name: 'mrn', hidden: true },
            { label: 'episno', name: 'episno', hidden: true },
            { label: 'seq', name: 'seq', width: 10, hidden: true, key: true },
            // { label: 'ICD Code', name: 'icdcode', width: 50, editable: true, editoptions: { readonly: 'readonly', style: 'background-color: #e9ecef; color: #495057; cursor: not-allowed;' } },
            { label: 'ICD Code', name: 'icdcode', width: 50, classes: 'wrap', canSearch: true, editable: true, 
                editrules: { required: true, custom: true, custom_func: cust_rules }, 
                // formatter: showdetail, 
                edittype: 'custom', 
                editoptions: { 
                    custom_element: icdcodeCustomEdit, 
                    custom_value: galGridCustomValue 
                }, 
            },
            { label: 'Description', name: 'description', classes: 'wrap', width: 120, editable: true, edittype: "textarea", editoptions: { style: "width: -webkit-fill-available; background-color: #e9ecef; color: #495057; cursor: not-allowed;", rows: 5, readonly: 'readonly' } },
            { label: 'Entered by', name: 'adduser', width: 50, hidden: true },
            { label: 'Date', name: 'adddate', width: 50, hidden: true },
        ],
        autowidth: true,
        multiSort: true,
        sortname: 'seq',
        sortorder: 'desc',
        viewrecords: true,
        loadonce: false,
        scroll: true,
        width: 900,
        height: 200,
        rowNum: 30,
        pager: "#jqGridPagerProcedureIcd",
        loadComplete: function (){
            if(addmore_jqgrid.more == true){$('#jqGridProcedureIcd_iladd').click();}
            else{
                $('#jqGrid2').jqGrid ('setSelection', "1");
            }
            $('.ui-pg-button').prop('disabled',true);
            addmore_jqgrid.edit = addmore_jqgrid.more = false; // reset
        },
        ondblClickRow: function (rowid, iRow, iCol, e){
            $("#jqGridProcedureIcd_iledit").click();
        },
    });
    
    ////////////////////////////////////////////////myEditOptions////////////////////////////////////////////////
    var myEditOptions_addProcedure = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            // window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            // dialog_icdcode.on();
            
            $("#icdcodeBtn").click(function (){
                // console.log("test");
                $("#ICDCodeDialog").dialog("open");
            });
            
            $("#jqGridPagerDelete_ProcedureIcd,#jqGridPagerRefresh_ProcedureIcd").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridProcedureIcd_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridProcedureIcd_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            // addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridProcedureIcd',urlParam_ProcedureIcd,'add_Procedure');
            errorField.length = 0;
            $("#jqGridPagerDelete_ProcedureIcd,#jqGridPagerRefresh_ProcedureIcd").show();
        },
        errorfunc: function (rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridProcedureIcd',urlParam_ProcedureIcd,'add_Procedure');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            if(errorField.length > 0)return false;
            
            let data = $('#jqGridProcedureIcd').jqGrid('getRowData', rowid);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $('#csrf_token').val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'procedure_save',
                });
            $("#jqGridProcedureIcd").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc : function (response){
            $("#jqGridPagerDelete_ProcedureIcd,#jqGridPagerRefresh_ProcedureIcd").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    /////////////////////////////////////////////myEditOptions_edit/////////////////////////////////////////////
    var myEditOptions_editProcedure = {
        keys: true,
        extraparam: {
            "_token": $("#csrf_token").val()
        },
        oneditfunc: function (rowid){
            // window.open('./icd11?callback_param=icdprocedure', '_blank');
            
            $("#icdcodeBtn").click(function (){
                // console.log("test");
                $("#ICDCodeDialog").dialog("open");
            });
            
            $("#jqGridPagerDelete_ProcedureIcd,#jqGridPagerRefresh_ProcedureIcd").hide();
            
            $("textarea[name='description']").keydown(function (e){ // when click tab at last column in header, auto save
                var code = e.keyCode || e.which;
                if (code == '9')$('#jqGridProcedureIcd_ilsave').click();
                // addmore_jqgrid.state = true;
                // $('#jqGridProcedureIcd_ilsave').click();
            });
        },
        aftersavefunc: function (rowid, response, options){
            if(addmore_jqgrid.state == true)addmore_jqgrid.more = true; // only addmore after save inline
            // state true maksudnyer ada isi, tak kosong
            refreshGrid('#jqGridProcedureIcd',urlParam_ProcedureIcd,'add_Procedure');
            errorField.length = 0;
            $("#jqGridPagerDelete_ProcedureIcd,#jqGridPagerRefresh_ProcedureIcd").show();
        },
        errorfunc: function(rowid,response){
            $('#p_error').text(response.responseText);
            refreshGrid('#jqGridProcedureIcd',urlParam_ProcedureIcd,'add_Procedure');
        },
        beforeSaveRow: function (options, rowid){
            $('#p_error').text('');
            // if(errorField.length > 0){console.log(errorField);return false;}
            
            let data = $('#jqGridProcedureIcd').jqGrid('getRowData', rowid);
            // console.log(data);
            
            let editurl = "./icdprocedure_MR/form?"+
                $.param({
                    _token: $("#csrf_token").val(),
                    mrn: $('#mrn_icdprocedure').val(),
                    episno: $('#episno_icdprocedure').val(),
                    action: 'procedure_edit',
                });
            $("#jqGridProcedureIcd").jqGrid('setGridParam', { editurl: editurl });
        },
        afterrestorefunc: function (response){
            $("#jqGridPagerDelete_ProcedureIcd,#jqGridPagerRefresh_ProcedureIcd").show();
        },
        errorTextFormat: function (data){
            alert(data);
        }
    };
    
    //////////////////////////////////////////jqGridPagerProcedureIcd//////////////////////////////////////////
    $("#jqGridProcedureIcd").inlineNav('#jqGridPagerProcedureIcd', {
        add: true,
        edit: true,
        cancel: true,
        // to prevent the row being edited/added from being automatically cancelled once the user clicks another row
        restoreAfterSelect: false,
        addParams: {
            addRowParams: myEditOptions_addProcedure
        },
        editParams: myEditOptions_editProcedure
    }).jqGrid('navButtonAdd', "#jqGridPagerProcedureIcd", {
        id: "jqGridPagerDelete_ProcedureIcd",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-trash",
        title: "Delete Selected Row",
        onClickButton: function (){
            selRowId = $("#jqGridProcedureIcd").jqGrid('getGridParam', 'selrow');
            if(!selRowId){
                alert('Please select row');
            }else{
                var result = confirm("Are you sure you want to delete this row?");
                if(result == true){
                    param = {
                        _token: $("#csrf_token").val(),
                        action: 'procedure_del',
                        seq: selrowData('#jqGridProcedureIcd').seq,
                    }
                    
                    $.post("./icdprocedure_MR/form?"+$.param(param), {oper:'del'}, function (data){
                        
                    }).fail(function (data){
                        //////////////////errorText(dialog,data.responseText);
                    }).done(function (data){
                        refreshGrid("#jqGridProcedureIcd", urlParam_ProcedureIcd);
                    });
                }else{
                    $("#jqGridPagerDelete_ProcedureIcd,#jqGridPagerRefresh_ProcedureIcd").show();
                }
            }
        },
    }).jqGrid('navButtonAdd', "#jqGridPagerProcedureIcd", {
        id: "jqGridPagerRefresh_ProcedureIcd",
        caption: "", cursor: "pointer", position: "last",
        buttonicon: "glyphicon glyphicon-refresh",
        title: "Refresh Table",
        onClickButton: function (){
            refreshGrid("#jqGridProcedureIcd", urlParam_ProcedureIcd);
        },
    });
    //////////////////////////////////////////////////end grid//////////////////////////////////////////////////
    
    ///////////////////////////////////////////////jqGridMMAGroup///////////////////////////////////////////////
    $("#jqGridMMAGroup").jqGrid({
        datatype: "local",
        editurl: "./icdprocedure_MR/form",
        colModel: [
            { label: 'idno', name: 'idno', width: 10, hidden: true, key: true },
            { label: 'compcode', name: 'compcode', width: 10, hidden: true },
            { label: 'MMA Group Code', name: 'mmagroupcode', width: 30, classes: 'wrap', canSearch: true },
            { label: 'Description', name: 'description', width: 100, classes: 'wrap', canSearch: true, checked: true, 
                editoptions: { 
                    style: "text-transform: uppercase" 
                } 
            },
            { label: 'active', name: 'active', width: 40, hidden: true },
            { label: 'adduser', name: 'adduser', width: 40, hidden: true },
            { label: 'adddate', name: 'adddate', width: 50, hidden: true },
            { label: 'lastuser', name: 'lastuser', width: 40, hidden: true },
            { label: 'lastupdate', name: 'lastupdate', width: 50, hidden: true },
        ],
        autowidth: true,
        multiSort: true,
        sortname: 'idno',
        sortorder: 'asc',
        viewrecords: true,
        loadonce: false,
        width: 900,
        height: 150,
        rowNum: 30,
        pager: "#jqGridPagerMMAGroup",
        onSelectRow: function (rowid, selected){
            // urlParamMMAMaster.filterVal[2] = selrowData("#jqGridMMAGroup").mmagroupcode;
            urlParamMMAMaster.mmagroupcode = selrowData("#jqGridMMAGroup").mmagroupcode;
            refreshGrid("#jqGridMMAMaster",urlParamMMAMaster);
        },
        loadComplete: function (){
            if($('#jqGridMMAGroup').data('lastselrow') == 'none'){
                $("#jqGridMMAGroup").setSelection($("#jqGridMMAGroup").getDataIDs()[0]);
            }else{
                $("#jqGridMMAGroup").setSelection($('#jqGridMMAGroup').data('lastselrow'));
                $('#jqGridMMAGroup tr#' + $('#jqGridMMAGroup').data('lastselrow')).focus();
            }
        },
        gridComplete: function (){
            if($('#jqGridMMAGroup').jqGrid('getGridParam', 'reccount') > 0 ){
                $("#jqGridMMAGroup").setSelection($("#jqGridMMAGroup").getDataIDs()[0]);
            }
            
            $("#searchForm input[name=Stext]").focus();
            fdl.set_array().reset();
        },
    });
    
    //////////////////////////////////////////////start grid pager//////////////////////////////////////////////
    $("#jqGridMMAGroup").jqGrid('navGrid', '#jqGridPagerMMAGroup', {
        view: false, edit: false, add: false, del: false, search: false,
        beforeRefresh: function (){
            refreshGrid("#jqGridMMAGroup",urlParamMMAGroup);
        },
    });
    
    ///////////////////////////////////////////////jqGridMMAMaster///////////////////////////////////////////////
    $("#jqGridMMAMaster").jqGrid({
        datatype: "local",
        editurl: "./icdprocedure_MR/form",
        colModel: [
            { label: 'idno', name: 'idno', width: 10, hidden: true, key: true },
            { label: 'compcode', name: 'compcode', width: 10, hidden: true },
            { label: 'ICD-9CM', name: 'mmacode', width: 30, classes: 'wrap', canSearch: true },
            { label: 'Description', name: 'description', width: 100, classes: 'wrap', canSearch: true, checked: true, 
                editoptions: { 
                    style: "text-transform: uppercase" 
                } 
            },
            { label: 'version', name: 'version', width: 40, hidden: true },
            { label: 'category', name: 'category', width: 40, hidden: true },
            { label: 'active', name: 'active', width: 40, hidden: true },
            { label: 'adduser', name: 'adduser', width: 40, hidden: true },
            { label: 'adddate', name: 'adddate', width: 50, hidden: true },
            { label: 'lastuser', name: 'lastuser', width: 40, hidden: true },
            { label: 'lastupdate', name: 'lastupdate', width: 50, hidden: true },
            { label: 'effdate', name: 'effdate', width: 40, hidden: true },
            { label: 'mmagroup', name: 'mmagroup', width: 90, hidden: true },
            { label: 'recstatus', name: 'recstatus', width: 90, hidden: true },
        ],
        autowidth: true,
        multiSort: true,
        sortname: 'idno',
        sortorder: 'asc',
        viewrecords: true,
        loadonce: false,
        width: 900,
        height: 150,
        rowNum: 30,
        pager: "#jqGridPagerMMAMaster",
        onSelectRow: function (rowid, selected){
            
        },
        loadComplete: function (){
            if($('#jqGridMMAMaster').data('lastselrow') == 'none'){
                $("#jqGridMMAMaster").setSelection($("#jqGridMMAMaster").getDataIDs()[0]);
            }else{
                $("#jqGridMMAMaster").setSelection($('#jqGridMMAMaster').data('lastselrow'));
                $('#jqGridMMAMaster tr#' + $('#jqGridMMAMaster').data('lastselrow')).focus();
            }
        },
        ondblClickRow: function (rowid, iRow, iCol, e){
            // 1. Get the double-clicked row data from #jqGridMMAMaster
            var rowData = $(this).jqGrid('getRowData', rowid);
            
            // 2. Find the currently selected/editing row ID in #jqGridProcedureIcd
            var targetRowId = $("#jqGridProcedureIcd").jqGrid('getGridParam', 'selrow');
            
            $("#ICDCodeDialog").dialog('close');
            
            if(targetRowId){
                // 3. Populate the active inline-edit inputs for icdcode and description
                // Note: Standard jqGrid inline edit inputs use the ID pattern: "#"+rowId+"_"+columnName
                // $("#"+targetRowId+"_icdcode").val(rowData.mmacode).trigger('change');
                $("#"+targetRowId+"_icdcode input").val(rowData.mmacode).trigger('change');
                
                $("#"+targetRowId+"_description").val(rowData.description);
                
                // 4. Focus to the description textarea
                setTimeout(function (){
                    $("#"+targetRowId+"_description").focus();
                }, 100);
            }
        },
        gridComplete: function (){
            if($('#jqGridMMAMaster').jqGrid('getGridParam', 'reccount') > 0 ){
                $("#jqGridMMAMaster").setSelection($("#jqGridMMAMaster").getDataIDs()[0]);
            }
            
            $("#searchForm input[name=Stext]").focus();
            fdl.set_array().reset();
        },
    });
    
    //////////////////////////////////////////////start grid pager//////////////////////////////////////////////
    $("#jqGridMMAMaster").jqGrid('navGrid', '#jqGridPagerMMAMaster', {
        view: false, edit: false, add: false, del: false, search: false,
        beforeRefresh: function (){
            refreshGrid("#jqGridMMAMaster",urlParamMMAMaster);
        },
    });
    
    ///////////////////////////////////////////formatter checkdetail///////////////////////////////////////////
    function showdetail(cellvalue, options, rowObject){
        var field, table, case_;
        switch(options.colModel.name){
            case 'icdcode': field=['mmacode','description'];table="hisdb.mmamaster";case_='icdcode';break;
        }
        var param = {action:'input_check',url:'util/get_value_default',table_name:table,field:field,value:cellvalue,filterCol:[field[0]],filterVal:[cellvalue]};
        
        fdl.get_array('CreditNoteAR',options,param,case_,cellvalue);
        
        if(cellvalue == null)cellvalue = " ";
        return cellvalue;
    }
    
    /////////////////////////////////////////////////cust_rules/////////////////////////////////////////////////
    function cust_rules(value, name){
        var temp = null;
        switch(name){
            case 'ICD Code': temp = $("#jqGridProcedureIcd input[name='icdcode']"); break;
        }
        if(temp == null) return [true,''];
        return(temp.hasClass("error"))?[false,"Please enter valid "+name+" value"]:[true,''];
    }
    
    /////////////////////////////////////////////////custom input/////////////////////////////////////////////////
    function icdcodeCustomEdit(val, opt){
        val = getEditVal(val);
        return $('<div class="input-group"><input jqgrid="jqGridProcedureIcd" optid="'+opt.id+'" id="'+opt.id+'" name="icdcode" type="text" class="form-control input-sm" style="text-transform:uppercase" data-validation="required" value="' + val + '" style="z-index: 0"><a class="input-group-addon btn btn-primary" id="icdcodeBtn"><span class="fa fa-ellipsis-h"></span></a></div><span class="help-block"></span>');
    }
    
    function galGridCustomValue(elem, operation, value){
        if(operation == 'get'){
            return $(elem).find("input").val();
        }
        else if(operation == 'set'){
            $('input',elem).val(value);
        }
    }
    
    // var dialog_icdcode = new ordialog(
    //     'icdcode', 'hisdb.mmagroup', "#jqGridProcedureIcd input[name='icdcode']", errorField,
    //     {
    //         colModel: [
    //             { label: 'Group Code', name: 'mmagroupcode', width: 200, classes: 'pointer', canSearch: true, or_search: true },
    //             { label: 'Description', name: 'description', width: 400, classes: 'pointer', canSearch: true, or_search: true, checked: true },
    //         ],
    //         urlParam: {
    //             filterCol: ['compcode'],
    //             filterVal: ['session.compcode']
    //         },
    //         ondblClickRow: function (event){
    //             if(event.type == 'keydown'){
    //                 var optid = $(event.currentTarget).get(0).getAttribute("optid");
    //                 var id_optid = optid.substring(0,optid.search("_"));
    //             }else{
    //                 var optid = $(event.currentTarget).siblings("input[type='text']").get(0).getAttribute("optid");
    //                 var id_optid = optid.substring(0,optid.search("_"));
    //             }
    //             $("#jqGridProcedureIcd #"+id_optid+"_description").focus().select();
    //         },
    //         loadComplete: function (data,obj){
    //             var searchfor = $("#jqGridProcedureIcd input#"+obj.id_optid+"_icdcode").val()
    //             var rows = data.rows;
    //             var gridname = '#'+obj.gridname;
                
    //             if(searchfor != undefined && rows.length > 1 && obj.ontabbing){
    //                 rows.forEach(function (e,i){
    //                     if(e.mmagroupcode.toUpperCase() == searchfor.toUpperCase().trim()){
    //                         let id = parseInt(i)+1;
    //                         $(gridname+' tr#'+id).click();
    //                         $(gridname+' tr#'+id).dblclick();
    //                     }
    //                 });
    //             }
    //         },
    //         gridComplete: function (obj){
    //             var gridname = '#'+obj.gridname;
    //             if($(gridname).jqGrid('getDataIDs').length == 1 && obj.ontabbing){
    //                 $(gridname+' tr#1').click();
    //                 $(gridname+' tr#1').dblclick();
    //             }else if($(gridname).jqGrid('getDataIDs').length == 0 && obj.ontabbing){
    //                 $('#'+obj.dialogname).dialog('close');
    //             }
    //         }
    //     }, {
    //         title: "Select ICD Code",
    //         open: function (){
    //             dialog_icdcode.urlParam.filterCol = ['compcode'];
    //             dialog_icdcode.urlParam.filterVal = ['session.compcode'];
    //         }
    //     },'urlParam','radio','tab'
    // );
    // dialog_icdcode.makedialog(false);
    
});

var errorField = [];
conf = {
    modules: 'logic',
    language: {
        requiredFields: 'You have not answered all required fields'
    },
    onValidate: function ($form){
        if(errorField.length > 0){
            return {
                element: $(errorField[0]),
                message: ''
            }
        }
    },
};

function empty_icdprocedure(){
    // panel header
    $('#name_show_icdprocedure').text('');
    $('#mrn_show_icdprocedure').text('');
    $('#ic_show_icdprocedure').text('');
    $('#sex_show_icdprocedure').text('');
    $('#dob_show_icdprocedure').text('');
    $('#age_show_icdprocedure').text('');
    $('#race_show_icdprocedure').text('');
    $('#religion_show_icdprocedure').text('');
    $('#occupation_show_icdprocedure').text('');
    $('#citizenship_show_icdprocedure').text('');
    $('#area_show_icdprocedure').text('');
    
    // formIcdProcedure
    $('#mrn_icdprocedure').val('');
    $("#episno_icdprocedure").val('');
}

function populate_icdprocedure(obj){
    // panel header
    $('#name_show_icdprocedure').text(obj.Name);
    $('#mrn_show_icdprocedure').text(("0000000" + obj.MRN).slice(-7));
    $('#ic_show_icdprocedure').text(obj.Newic);
    $('#sex_show_icdprocedure').text(if_none(obj.Sex).toUpperCase());
    $('#dob_show_icdprocedure').text(dob_chg(obj.DOB));
    $('#age_show_icdprocedure').text(dob_age(obj.DOB)+' (YRS)');
    $('#race_show_icdprocedure').text(if_none(obj.raceDesc).toUpperCase());
    $('#religion_show_icdprocedure').text(if_none(obj.religion).toUpperCase());
    $('#occupation_show_icdprocedure').text(if_none(obj.OccupCode).toUpperCase());
    $('#citizenship_show_icdprocedure').text(if_none(obj.Citizencode).toUpperCase());
    $('#area_show_icdprocedure').text(if_none(obj.AreaCode).toUpperCase());
    
    // formIcdProcedure
    $('#mrn_icdprocedure').val(obj.MRN);
    $("#episno_icdprocedure").val(obj.Episno);
    
    // table jqGridFinalDiag
    urlParam_FinalDiag.mrn = obj.MRN;
    urlParam_FinalDiag.episno = obj.Episno;
    
    // table jqGridExternalCause
    urlParam_ExternalCause.mrn = obj.MRN;
    urlParam_ExternalCause.episno = obj.Episno;
    
    // table jqGridUnderCause
    urlParam_UnderCause.mrn = obj.MRN;
    urlParam_UnderCause.episno = obj.Episno;
    
    // table jqGridProcedureIcd
    urlParam_ProcedureIcd.mrn = obj.MRN;
    urlParam_ProcedureIcd.episno = obj.Episno;
}

function autoinsert_rowdata(form,rowData){
    $.each(rowData, function (index, value){
        var input = $(form+" [name='"+index+"']");
        if(input.is("[type=radio]")){
            $(form+" [name='"+index+"'][value='"+value+"']").prop('checked', true);
        }else if(input.is("[type=checkbox]")){
            if(value == 1){
                $(form+" [name='"+index+"']").prop('checked', true);
            }
        }else if(input.is("textarea")){
            if(value !== null){
                let newval = value.replaceAll("</br>",'\n');
                input.val(newval);
            }
        }else{
            input.val(value);
        }
    });
}

$('#jqGridIcdProcedure_panel').on('shown.bs.collapse', function (){
    SmoothScrollTo('#jqGridIcdProcedure_panel', 300, 114);
    $('#pg_jqGridPagerFinalDiag table.ui-pager-table, #pg_jqGridPagerExternalCause table.ui-pager-table, #pg_jqGridPagerUnderCause table.ui-pager-table, #pg_jqGridPagerProcedureIcd table.ui-pager-table').show();
    
    let curtype = $("#jqGridIcdProcedure_panel").data('curtype');
    $('#jqGridIcdProcedure_panel.nav-tabs a#'+curtype).tab('show');
    
    $('#jqGridIcdProcedure_panel').find('.nav a:first').tab('show');
    
    $("#jqGridFinalDiag").jqGrid('setGridWidth', Math.floor($("#jqGridFinalDiag_c")[0].offsetWidth-$("#jqGridFinalDiag_c")[0].offsetLeft-14));
    refreshGrid("#jqGridFinalDiag", urlParam_FinalDiag);
    
    $('#icdprocedure_panel_title').show();
    $('#icdprocedure_title').hide();
    $("#icdprocedure_div").css("top", "48px");
});

$('#jqGridIcdProcedure_panel').on('hidden.bs.collapse', function (){
    $("#jqGridIcdProcedure_panel > div").scrollTop(0);
    $("#jqGridIcdProcedure_panel #jqGridIcdProcedure_panel li").removeClass('active');
    
    $('#icdprocedure_panel_title').hide();
    $('#icdprocedure_title').show();
    $("#icdprocedure_div").css("top", "18px");
});

function check_same_usr_edit(data){
    let same = true;
    var adduser = data.adduser;
    
    if(adduser == undefined){
        return false;
    }else if(adduser.toUpperCase() != $('#curr_user').val().toUpperCase()){
        return false;
    }
    
    return same;
}

function icd11_callback(callback_param,icdobj){
    if(callback_param == 'icdprocedure'){
        $('input[type=text][name=icdcode]').val(icdobj.code);
        $("textarea[name='description']").val(icdobj.desc);
    }
}