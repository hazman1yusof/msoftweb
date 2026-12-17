
$.jgrid.defaults.responsive = true;
$.jgrid.defaults.styleUI = 'Bootstrap';
var errorField = [];

$(document).ready(function () {

	$.validate({
		modules: 'sanitize',
		language: {
			requiredFields: 'Please Enter Value'
		},
	});
	
	conf = {
		onValidate: function ($form){
			if(errorField.length > 0){
				show_errors(errorField,'#formdata');
				return [{
					element: $('#'+$form.attr('id')+' input[name='+errorField[0]+']'),
					message: ''
				}];
			}
		},
	};

	/////////////////////////////////// jqgrid //////////////////////////////////////////////////////////
	var urlParam = {
		// action: 'get_table_default',
		// url:'util/get_table_default',
		action: 'preepis_apprv_maintable',
		url:'./pat_mast/table',
	}

	$("#jqGrid").jqGrid({
		datatype: "local",
		colModel: [
            { label: 'MRN', name: 'mrn' , width: 5, formatter: padzero, unformat: unpadzero},
            { label: 'Name', name: 'Name' , width: 15, classes: 'wrap'},
            { label: 'Payer', name: 'payer' , width: 15, classes: 'wrap', hidden: true},
            { label: 'Newic', name: 'Newic', width: 10 },
            { label: 'apptidno', name: 'apptidno', hidden: true},
            { label: 'Handphone', name: 'telhp' , width: 7},
            { label: 'Episno', name: 'episno', width: 6 , formatter: pre_episode_episno},
            { label: 'Birth Date.', name: 'DOB', width: 8 },
            { label: 'Sex', name: 'sex', width: 5 },
            { label: 'Status', name: 'episstatus', width: 10 },
            { label: 'Remark', name: 'remarks', width: 15, classes: 'wrap'},
            { label: 'idno', name: 'idno', hidden:true},
			{ label: ' ', name: 'Checkbox',sortable:false, width: 5,align: "center", formatter: formatterCheckbox ,hidden:false},

		],
		autowidth: true,
		shrinkToFit: true,
		multiSort: true,
		viewrecords: true,
		loadonce: false,
		// sortname:'purordhd_idno',
		// sortorder:'desc',
		width: 900,
		height: 250,
		rowNum: 300,
		pager: "#jqGridPager",
		onSelectRow: function (data, rowid, selected) {
		},
		ondblClickRow: function(rowid, iRow, iCol, e){
		},
		gridComplete: function () {
		},
		loadComplete: function(){
		},
	});

	////////////////////// set label jqGrid right ////////////////////////////////////////////////
	jqgrid_label_align_right("#jqGrid");

	/////////////////////////start grid pager/////////////////////////////////////////////////////////

	$("#jqGrid").jqGrid('navGrid', '#jqGridPager', {
		view: false, edit: false, add: false, del: false, search: false,
		beforeRefresh: function () {
			refreshGrid("#jqGrid", urlParam);
		},
	});

	refreshGrid("#jqGrid", urlParam);

    function pre_episode_episno(cellvalue, options, rowObject){
        return Number(cellvalue)+1;
    }

	$('#but_post_jq').click(function(){
		var checked = $("input[name=checkbox_selection]:checked");

		if(checked.length > 0){
			var var_idno = [];
			checked.each(function(i,e){
				var_idno.push(e['id']);
			});

			var obj_param={
	            action:'preepis_approved',
	            url:'./pat_mast/table',
	            var_idno:var_idno
	        };

		    $.get( "pat_mast/table?"+$.param(obj_param), function( data ) {
		        
		    },'json').done(function(data) {
		        if(!$.isEmptyObject(data)){
		        	refreshGrid("#jqGrid", urlParam);
		        }
		    });

		}else{
			alert('Pick patient from table below to be APPROVED')
		}
	});

	$('#but_post_jq_pp').click(function(){
		var checked = $("input[name=checkbox_selection]:checked");

		if(checked.length > 0){
			$("#dialog_remarks").dialog( "open" );
		}else{
			alert('Pick patient from table below to be APPROVED')
		}
	});

	var butt1_rem = 
		[{
			text: "Save",click: function() {
				var checked = $("input[name=checkbox_selection]:checked");

				var var_idno = [];
				checked.each(function(i,e){
					var_idno.push(e['id']);
				});

				var obj_param={
		            action:'preepis_pending_payment',
		            url:'./pat_mast/table',
		            var_idno:var_idno,
		            remarks:$('#remarks2').val()
		        };

			    $.get( "pat_mast/table?"+$.param(obj_param), function( data ) {
			        
			    },'json').done(function(data) {
			        if(!$.isEmptyObject(data)){
			        	refreshGrid("#jqGrid", urlParam);
						$("#dialog_remarks").dialog('close');
			        }
			    });
			}
		},{
			text: "Cancel",click: function() {
				$(this).dialog('close');
			}
		}];
	
	$("#dialog_remarks").dialog({
		autoOpen: false,
		width: 4/10 * $(window).width(),
		modal: true,
		open: function( event, ui ) {
			$('#remarks2').val('');
		},
		close: function(){
		},
		buttons : butt1_rem
	});

	$("#ARStatementDialog").dialog({
		autoOpen: false,
		width: 5/10 * $(window).width(),
		modal: true,
		open: function (){
			var data = selrowData('#jqGrid');
			$('#formARStatement input[name = debtorcode_from]').val(data.payer);
			$('#formARStatement input[name = debtorcode_to]').val(data.payer);

			dialog_debtorFrom.on();
			dialog_debtorTo.on();
			parent_close_disabled(true);
		},
		close: function (event, ui){
			dialog_debtorFrom.off();
			dialog_debtorTo.off();
			parent_close_disabled(false);
		},
		buttons:
		[
		// 	{
		// 	text: "Generate PDF", click: function (){
		// 		window.open('./arenquiry/showpdf?debtorcode_from='+$('#debtorcode_from').val()+'&debtorcode_to='+$("#debtorcode_to").val()+'&datefr='+$("#datefr").val()+'&dateto='+$("#dateto").val(), '_blank');
		// 		// window.location='./arenquiry/showpdf?debtorcode_from='+$('#debtorcode_from').val()+'&debtorcode_to='+$("#debtorcode_to").val()+'&datefr='+$("#datefr").val()+'&dateto='+$("#dateto").val();
		// 	}
		// },
		{
			text: "Generate Excel", click: function (){

				// $('button[classes=ARStatementDialog_xls_btn]').hide();
				// $('button[classes=ARStatementDialog_xls_btn]').parent().prepend(`<i class="fa fa-circle-o-notch fa-spin fa-fw"></i>`);

				var url = './arenquiry/showExcel?debtorcode_from='+$('#debtorcode_from').val()+'&debtorcode_to='+$("#debtorcode_to").val()+'&dateto='+$("#dateto").val();
				console.log(url);

				window.open(url, '_blank');
				// window.location='./arenquiry/showExcel?debtorcode_from='+$('#debtorcode_from').val()+'&debtorcode_to='+$("#debtorcode_to").val()+'&datefr='+$("#datefr").val()+'&dateto='+$("#dateto").val();
			},classes: "ARStatementDialog_xls_btn"
		},{
			text: "Cancel", click: function (){
				$(this).dialog('close');
			}
		}],
	});
	
	$('#ar_statement').click(function (){
		$("#ARStatementDialog").dialog("open");
	});

	var dialog_debtorFrom = new ordialog(
		'debtorcode_from', 'debtor.debtormast', '#formARStatement input[name = debtorcode_from]', 'errorField',
		{
			colModel: [
				{ label: 'Debtor Code', name: 'debtorcode', width: 200, classes: 'pointer', canSearch: true, or_search: true },
				{ label: 'Debtor Name', name: 'name', width: 400, classes: 'pointer', canSearch: true, checked: true, or_search: true },
			],
			urlParam: {
				filterCol: ['compcode','recstatus'],
				filterVal: ['session.compcode','ACTIVE']
			},
			ondblClickRow: function (){
				let data = selrowData('#'+dialog_debtorFrom.gridname);
				// $('#apacthdr_actdate').focus();
				$('#formARStatement input[name = debtorcode_to]').val(data.debtorcode);
			},
			gridComplete: function (obj){
				var gridname = '#'+obj.gridname;
				if($(gridname).jqGrid('getDataIDs').length == 1 && obj.ontabbing){
					$(gridname+' tr#1').click();
					$(gridname+' tr#1').dblclick();
				}else if($(gridname).jqGrid('getDataIDs').length == 0 && obj.ontabbing){
					$('#'+obj.dialogname).dialog('close');
				}
			}
		},{
			title: "Select Debtor Code",
			open: function (){
				dialog_debtorFrom.urlParam.filterCol = ['recstatus','compcode'],
				dialog_debtorFrom.urlParam.filterVal = ['ACTIVE','session.compcode']
			},
			close: function (obj_){
			},
			after_check: function (data,self,id,fail,errorField){
				let value = $(id).val();
				if(value.toUpperCase() == 'ZZZ'){
					ordialog_buang_error_shj(id,errorField);
					if($.inArray('debtorcode_to',errorField) !== -1){
						errorField.splice($.inArray('debtorcode_to',errorField), 1);
					}
				}
			},
			justb4refresh: function (obj_){
				obj_.urlParam.searchCol2 = [];
				obj_.urlParam.searchVal2 = [];
			},
			justaftrefresh: function (obj_){
				$("#Dtext_"+obj_.unique).val('');
			}
		},'urlParam','radio','tab'
	);
	dialog_debtorFrom.makedialog(true);
	
	var dialog_debtorTo = new ordialog(
		'debtorcode_to', 'debtor.debtormast', '#formARStatement input[name = debtorcode_to]', errorField,
		{
			colModel: [
				{ label: 'Debtor Code', name: 'debtorcode', width: 200, classes: 'pointer', canSearch: true, or_search: true },
				{ label: 'Debtor Name', name: 'name', width: 400, classes: 'pointer', canSearch: true, checked: true, or_search: true },
			],
			urlParam: {
				filterCol: ['compcode','recstatus'],
				filterVal: ['session.compcode','ACTIVE']
			},
			ondblClickRow: function (){
			},
			gridComplete: function (obj){
				var gridname = '#'+obj.gridname;
				if($(gridname).jqGrid('getDataIDs').length == 1 && obj.ontabbing){
					$(gridname+' tr#1').click();
					$(gridname+' tr#1').dblclick();
				}else if($(gridname).jqGrid('getDataIDs').length == 0 && obj.ontabbing){
					$('#'+obj.dialogname).dialog('close');
				}
			}
		},{
			title: "Select Debtor Code",
			open: function (){
				dialog_debtorTo.urlParam.filterCol = ['recstatus','compcode'],
				dialog_debtorTo.urlParam.filterVal = ['ACTIVE','session.compcode']
			},
			close: function (obj_){
			},
			after_check: function (data,self,id,fail,errorField){
				let value = $(id).val();
				if(value.toUpperCase() == 'ZZZ'){
					ordialog_buang_error_shj(id,errorField);
					if($.inArray('debtorcode_to',errorField) !== -1){
						errorField.splice($.inArray('debtorcode_to',errorField), 1);
					}
				}
			},
			justb4refresh: function (obj_){
				obj_.urlParam.searchCol2 = [];
				obj_.urlParam.searchVal2 = [];
			},
			justaftrefresh: function (obj_){
				$("#Dtext_"+obj_.unique).val('');
			}
		},'urlParam','radio','tab'
	);
	dialog_debtorTo.makedialog(true);
});

function formatterCheckbox(cellvalue, options, rowObject){
	if(options.gid != "jqGrid"){
		return "<button class='btn btn-xs btn-danger btn-md' id='delete_"+rowObject.idno+"' ><i class='fa fa-trash' aria-hidden='true'></i></button>";
	}

	if(rowObject.episstatus == "PENDING APPROVAL" || rowObject.episstatus == "PENDING PAYMENT"){
		return "<input type='checkbox' name='checkbox_selection' id='"+rowObject.idno+"' data-idno='"+rowObject.idno+"' data-rowid='"+options.rowId+"'>";
	}

	return ' ';
}