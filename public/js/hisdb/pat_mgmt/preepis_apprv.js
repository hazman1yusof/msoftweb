
$.jgrid.defaults.responsive = true;
$.jgrid.defaults.styleUI = 'Bootstrap';

$(document).ready(function () {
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
            { label: 'Newic', name: 'Newic', width: 10 },
            { label: 'apptidno', name: 'apptidno', hidden: true},
            { label: 'Handphone', name: 'telhp' , width: 8},
            { label: 'Episno', name: 'episno', width: 5 },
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