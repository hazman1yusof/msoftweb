
$.jgrid.defaults.responsive = true;
$.jgrid.defaults.styleUI = 'Bootstrap';
var editedRow=0;

$(document).ready(function () {
	$("body").show();
	
	//////////////////////validation//////////////////////
	$.validate({
		language : {
			requiredFields: ''
		},
	});
	
	var errorField=[];
	conf = {
		onValidate : function($form) {
			if(errorField.length>0){
				return {
					element : $(errorField[0]),
					message : ' '
				}
			}
		},
	};
	
	//////////////////////////////////////////////////////////////////////////////////////
	var fdl = new faster_detail_load();
	var err_reroll_icd9cmCat = new err_reroll('#jqGridIcd9cmCat',['mmagroupcode', 'description']);
	var err_reroll_icd9cm = new err_reroll('#jqGridIcd9cm',['mmacode', 'description']);
	
	//////////////////////////////////////icd9cmCat starts//////////////////////////////////////
	//////////////////////////////////parameter for jqgrid url//////////////////////////////////
	var urlParam_icd9cmCat = {
		action: 'get_table_default',
		url: 'util/get_table_default',
		field: '',
		table_name: 'hisdb.mmagroup',
		table_id: 'mmagroupcode',
		filterCol: ['compcode'],
		filterVal: ['session.compcode'],
		sort_idno: true
	}
	
	///////////////////////////////////parameter for saving url///////////////////////////////////
	var addmore_jqgridIcd9cmCat={more:false,state:false,edit:false}
	
	$("#jqGridIcd9cmCat").jqGrid({
		datatype: "local",
		editurl: "./icd9cm/form",
		colModel: [
			{ label: 'compcode', name: 'compcode', width: 5, hidden: true, key: true },
			{ label: 'idno', name: 'idno', width: 5, hidden: true, key: true },
			{ label: 'Category', name: 'mmagroupcode', width: 30, classes: 'wrap', editable: true, editrules: { required: true },
				editoptions: {
					style: "text-transform: uppercase"
				}
			},
			{ label: 'Description', name: 'description', width: 100, classes: 'wrap', editable: true, editrules: { required: true },
				editoptions: {
					style: "text-transform: uppercase"
				}
			},
			{ label: 'Add User', name: 'adduser', width: 40, hidden: true },
			{ label: 'Add Date', name: 'adddate', width: 50, hidden: true },
			{ label: 'Upd User', name: 'lastuser', width: 40, hidden: true },
			{ label: 'Upd Date', name: 'lastupdate', width: 50, hidden: true },
			{ label: 'Del User', name: 'deluser', width: 40, hidden: true },
			{ label: 'Del Date', name: 'deldate', width: 50, hidden: true },
		],
		autowidth: true,
		multiSort: true,
		sortname: 'idno',
		sortorder: 'asc',
		viewrecords: true,
		loadonce: false,
		width: 900,
		height: 350,
		rowNum: 30,
		pager: "#jqGridPagerIcd9cmCat",
		onSelectRow:function(rowid, selected){
			if(!err_reroll_icd9cmCat.error)$('#p_error').text('');   //hilangkan error msj after save

			urlParam_icd9cm.mmagroupcode=selrowData("#jqGridIcd9cmCat").mmagroupcode;
			refreshGrid("#jqGridIcd9cm",urlParam_icd9cm);
		},
		loadComplete: function(){
			if(addmore_jqgridIcd9cmCat.more == true){
				$('#jqGridIcd9cmCat_iladd').click();
			}else if($('#jqGridIcd9cmCat').data('lastselrow') == 'none'){
				$("#jqGridIcd9cmCat").setSelection($("#jqGridIcd9cmCat").getDataIDs()[0]);
			}else{
				$("#jqGridIcd9cmCat").setSelection($('#jqGridIcd9cmCat').data('lastselrow'));
				$('#jqGridIcd9cmCat tr#' + $('#jqGridIcd9cmCat').data('lastselrow')).focus();
			}
			
			addmore_jqgridIcd9cmCat.edit = addmore_jqgridIcd9cmCat.more = false; //reset
			if(err_reroll_icd9cmCat.error == true){
				err_reroll_icd9cmCat.reroll();
			}
		},
		ondblClickRow: function(rowid, iRow, iCol, e){
			$("#jqGrid_divs_iledit").click();
			$('#p_error').text('');   //hilangkan duplicate error msj after save
		},
		gridComplete: function () {
			if($('#jqGridIcd9cmCat').jqGrid('getGridParam', 'reccount') > 0 ){
				$("#jqGridIcd9cmCat").setSelection($("#jqGridIcd9cmCat").getDataIDs()[0]);
			}
			
			// $("#searchForm input[name=Stext]").focus();
			fdl.set_array().reset();
		},
	});
	
	function check_cust_rules_icd9cmCat(rowid){
		var chk = ['mmagroupcode','description'];
		chk.forEach(function(e,i){
			var val = $("#jqGridIcd9cmCat input[name='"+e+"']").val();
			if(val.trim().length <= 0){
				myerrorIt_only("#jqGridIcd9cmCat input[name='"+e+"']",true);
			}else{
				myerrorIt_only("#jqGridIcd9cmCat input[name='"+e+"']",false);
			}
		})
	}
	
	/////////////////////////////////////////myEditOptions/////////////////////////////////////////
	var myEditOptions_Icd9cmCat = {
		keys: true,
		extraparam:{
			"_token": $("#_token").val()
		},
		oneditfunc: function (rowid) {
			$('#jqGridIcd9cmCat').data('lastselrow','none');
			$("#jqGridPagerDelete_Icd9cmCat,#jqGridPagerRefresh_Icd9cmCat").hide();
			$("input[name='description']").keydown(function(e) {	//when click tab at last column in header, auto save
				var code = e.keyCode || e.which;
				if (code == '9')$('#jqGridIcd9cmCat_ilsave').click();
				// addmore_jqgridIcd9cmCat.state = true;
				// $('#jqGridIcd9cmCat_ilsave').click();
			});
			$("#jqGridIcd9cmCat input[type='text']").on('focus',function(){
				$("#jqGridIcd9cmCat input[type='text']").parent().removeClass( "has-error" );
				$("#jqGridIcd9cmCat input[type='text']").removeClass( "error" );
			});
		},
		aftersavefunc: function (rowid, response, options) {
			// if(addmore_jqgridIcd9cmCat.state == true)addmore_jqgridIcd9cmCat.more=true; //only addmore after save inline
			addmore_jqgridIcd9cmCat.more = true;
			//state true maksudnyer ada isi, tak kosong
			refreshGrid('#jqGridIcd9cmCat',urlParam_icd9cmCat,'add_icd9cmCat');
			errorField.length=0;
			$("#jqGridPagerDelete_Icd9cmCat,#jqGridPagerRefresh_Icd9cmCat").show();
		},
		errorfunc: function(rowid,response){
			var data = JSON.parse(response.responseText)
			// $('#p_error').text(response.responseText);
			err_reroll_icd9cmCat.old_data = data.request;
			err_reroll_icd9cmCat.error = true;
			err_reroll_icd9cmCat.errormsg = data.errormsg;
			refreshGrid('#jqGridIcd9cmCat',urlParam_icd9cmCat,'add_icd9cmCat');
		},
		beforeSaveRow: function (options, rowid) {
			$('#p_error').text('');
			if(errorField.length>0)return false;
			
			let data = $('#jqGridIcd9cmCat').jqGrid ('getRowData', rowid);
			// console.log(data);
			
			check_cust_rules_icd9cmCat();
			let editurl = "./icd9cm/form?"+
				$.param({
					action: 'icd9cmCat_save',
				});
			$("#jqGridIcd9cmCat").jqGrid('setGridParam', { editurl: editurl });
		},
		afterrestorefunc : function( response ) {
			refreshGrid('#jqGridIcd9cmCat',urlParam_icd9cmCat,'add_icd9cmCat');
			$("#jqGridPagerDelete_Icd9cmCat,#jqGridPagerRefresh_Icd9cmCat").show();
		},
		errorTextFormat: function (data) {
			alert(data);
		}
	};
	
	var myEditOptions_edit_icd9cmCat = {
		keys: true,
		extraparam:{
			"_token": $("#_token").val()
		},
		oneditfunc: function (rowid) {
			$('#jqGridIcd9cmCat').data('lastselrow',rowid);
			$("#jqGridPagerDelete_Icd9cmCat,#jqGridPagerRefresh_Icd9cmCat").hide();
			$("input[name='mmagroupcode']").attr('disabled','disabled');
			$("input[name='description']").keydown(function(e) {	//when click tab at last column in header, auto save
				var code = e.keyCode || e.which;
				if (code == '9')$('#jqGridIcd9cmCat_ilsave').click();
				// addmore_jqgridIcd9cmCat.state = true;
				// $('#jqGridIcd9cmCat_ilsave').click();
			});
			$("#jqGridIcd9cmCat input[type='text']").on('focus',function(){
				$("#jqGridIcd9cmCat input[type='text']").parent().removeClass( "has-error" );
				$("#jqGridIcd9cmCat input[type='text']").removeClass( "error" );
			});
		},
		aftersavefunc: function (rowid, response, options) {
			if(addmore_jqgridIcd9cmCat.state == true)addmore_jqgridIcd9cmCat.more=true; //only addmore after save inline
			//state true maksudnyer ada isi, tak kosong
			refreshGrid('#jqGridIcd9cmCat',urlParam_icd9cmCat,'edit_icd9cmCat');
			errorField.length=0;
			$("#jqGridPagerDelete_Icd9cmCat,#jqGridPagerRefresh_Icd9cmCat").show();
		},
		errorfunc: function(rowid,response){
			$('#p_error').text(response.responseText);
			refreshGrid('#jqGridIcd9cmCat',urlParam_icd9cmCat,'edit_icd9cmCat');
		},
		beforeSaveRow: function (options, rowid) {
			$('#p_error').text('');
			if(errorField.length>0)return false;
			
			let data = $('#jqGridIcd9cmCat').jqGrid ('getRowData', rowid);
			// console.log(data);
			
			let editurl = "./icd9cm/form?"+
				$.param({
					action: 'icd9cmCat_edit',
				});
			$("#jqGridIcd9cmCat").jqGrid('setGridParam', { editurl: editurl });
		},
		afterrestorefunc : function( response ) {
			refreshGrid('#jqGridIcd9cmCat',urlParam_icd9cmCat,'edit_icd9cmCat');
			$("#jqGridPagerDelete_Icd9cmCat,#jqGridPagerRefresh_Icd9cmCat").show();
		},
		errorTextFormat: function (data) {
			alert(data);
		}
	};
	
	////////////////////////////////////////start grid pager////////////////////////////////////////
	$("#jqGridIcd9cmCat").inlineNav('#jqGridPagerIcd9cmCat', {
		add: false, edit: false, cancel: false, save: false,
		// to prevent the row being edited/added from being automatically cancelled once the user clicks another row
		restoreAfterSelect: false,
		addParams: {
			addRowParams: myEditOptions_Icd9cmCat
		},
		editParams: myEditOptions_edit_icd9cmCat
	// }).jqGrid('navButtonAdd', "#jqGridPagerIcd9cmCat", {
	// 	id: "jqGridPagerDelete_Icd9cmCat",
	// 	caption: "", cursor: "pointer", position: "last",
	// 	buttonicon: "glyphicon glyphicon-trash",
	// 	title: "Delete Selected Row",
	// 	onClickButton: function () {
	// 		selRowId = $("#jqGridIcd9cmCat").jqGrid('getGridParam', 'selrow');
	// 		if (!selRowId) {
	// 			bootbox.alert('Please select row');
	// 		} else {
	// 			bootbox.confirm({
	// 				message: "Are you sure you want to delete this row?",
	// 				buttons: {
	// 					confirm: { label: 'Yes', className: 'btn-success', }, cancel: { label: 'No', className: 'btn-danger' }
	// 				},
	// 				callback: function (result) {
	// 					if (result == true) {
	// 						param = {
	// 							_token: $("#_token").val(),
	// 							action: 'icd9cmCat_del',
	// 							mmagroupcode: $('#mmagroupcode').val(),
	// 							idno: selrowData('#jqGridIcd9cmCat').idno,
	// 						}
	// 						$.post( "./icd9cm/form?"+$.param(param),{oper:'del_icd9cmCat'}, function( data ){
	// 						}).fail(function (data) {
	// 							//////////////////errorText(dialog,data.responseText);
	// 						}).done(function (data) {
	// 							refreshGrid("#jqGridIcd9cmCat", urlParam_icd9cmCat);
	// 						});
	// 					}else{
	// 						$("#jqGridPagerDelete_Icd9cmCat,#jqGridPagerRefresh_Icd9cmCat").show();
	// 					}
	// 				}
	// 			});
	// 		}
	// 	},
	}).jqGrid('navButtonAdd', "#jqGridPagerIcd9cmCat", {
		id: "jqGridPagerRefresh_Icd9cmCat",
		caption: "", cursor: "pointer", position: "last",
		buttonicon: "glyphicon glyphicon-refresh",
		title: "Refresh Table",
		onClickButton: function () {
			refreshGrid("#jqGridIcd9cmCat", urlParam_icd9cmCat);
		},
	});
	//////////////////////////////////////////end grid//////////////////////////////////////////
	
	////////////////////////add field into param, refresh grid if needed////////////////////////
	addParamField('#jqGridIcd9cmCat', true, urlParam_icd9cmCat);
	///////////////////////////////////////icd9cmCat ends///////////////////////////////////////
	
	////////////////////////////////////////icd9cm starts////////////////////////////////////////
	//////////////////////////////////parameter for jqGridIcd9cm url//////////////////////////////////
	var urlParam_icd9cm = {
		action: 'get_table_icd9cm',
		url: './icd9cm/table',
	}

	///////////////////////////////////////jqGridIcd9cm///////////////////////////////////////
	var addmore_jqgridIcd9cm={more:false,state:false,edit:false}

	$("#jqGridIcd9cm").jqGrid({
		datatype: "local",
		editurl: "./icd9cm/form",
		colModel: [
			{ label: 'compcode', name: 'compcode', width: 5, hidden: true, key: true },
			{ label: 'idno', name: 'idno', width: 5, hidden: true, key: true },
			{ label: 'ICD-9CM', name: 'mmacode', width: 30, classes: 'wrap', canSearch: true, editable: true, editrules: { required: true },
				editoptions: {
					style: "text-transform: uppercase"
				}
			},
			{ label: 'Description', name: 'description', width: 100, classes: 'wrap', canSearch: true, checked: true, editable: true, editrules: { required: true },
				editoptions: {
					style: "text-transform: uppercase"
				}
			},
			{ label: 'Add User', name: 'adduser', width: 40, hidden: true },
			{ label: 'Add Date', name: 'adddate', width: 50, hidden: true },
			{ label: 'Upd User', name: 'upduser', width: 40, hidden: true },
			{ label: 'Upd Date', name: 'upddate', width: 50, hidden: true },
			{ label: 'lastipaddress', name: 'lastipaddress', width: 40, hidden: true },
			{ label: 'lastcomputerid', name: 'lastcomputerid', width: 90, hidden: true },
			{ label: 'Status', name: 'recstatus', width: 30, classes: 'wrap', hidden: true, editable: true, edittype: "select", formatter: 'select',
				editoptions:{ value: "ACTIVE:ACTIVE;DEACTIVE:DEACTIVE" },
				cellattr: function(rowid, cellvalue) {
					return cellvalue == 'DEACTIVE' ? 'class="alert alert-danger"': ''
				},
			},
			{ label: 'version', name: 'version', width: 50, hidden: true },
		],
		autowidth: true,
		multiSort: true,
		sortname: 'idno',
		sortorder: 'asc',
		viewrecords: true,
		loadonce: false,
		width: 900,
		height: 350,
		rowNum: 30,
		pager: "#jqGridPagerIcd9cm",
		onSelectRow:function(rowid, selected){
			if(!err_reroll_icd9cm.error)$('#p_error').text('');   //hilangkan error msj after save
			
		},
		loadComplete: function(){
			if(addmore_jqgridIcd9cm.more == true){
				$('#jqGridIcd9cm_iladd ').click();
			}else if($('#jqGridIcd9cm').data('lastselrow') == 'none'){
				$("#jqGridIcd9cm").setSelection($("#jqGridIcd9cm").getDataIDs()[0]);
			}else{
				$("#jqGridIcd9cm").setSelection($('#jqGridIcd9cm').data('lastselrow'));
				$('#jqGridIcd9cm tr#' + $('#jqGridIcd9cm').data('lastselrow')).focus();
			}
			
			addmore_jqgridIcd9cm.edit = addmore_jqgridIcd9cm.more = false; //reset
			if(err_reroll_icd9cm.error == true){
				err_reroll_icd9cm.reroll();
			}
		},
		ondblClickRow: function(rowid, iRow, iCol, e){
			$("#jqGridIcd9cm_iledit").click();
			$('#p_error').text('');   //hilangkan duplicate error msj after save
		},
		gridComplete: function () {
			if($('#jqGridIcd9cm').jqGrid('getGridParam', 'reccount') > 0 ){
				$("#jqGridIcd9cm").setSelection($("#jqGridIcd9cm").getDataIDs()[0]);
			}
			
			$("#searchForm input[name=Stext]").focus();
			fdl.set_array().reset();
		},
	});

	function check_cust_rules_Icd9cm(rowid){
		var chk = ['mmacode','description'];
		chk.forEach(function(e,i){
			var val = $("#jqGridIcd9cm input[name='"+e+"']").val();
			if(val.trim().length <= 0){
				myerrorIt_only("#jqGridIcd9cm input[name='"+e+"']",true);
			}else{
				myerrorIt_only("#jqGridIcd9cm input[name='"+e+"']",false);
			}
		})
	}
	
	/////////////////////////////////////////myEditOptions/////////////////////////////////////////
	var myEditOptions_Icd9cm = {
		keys: true,
		extraparam:	{
			"_token": $("#_token").val()
		},
		oneditfunc: function (rowid) {
			$('#jqGridIcd9cm').data('lastselrow','none');
			$("#jqGridPagerDelete_Icd9cm,#jqGridPagerRefresh_Icd9cm").hide();
			
			$("input[name='description']").keydown(function(e) {	//when click tab at last column in header, auto save
				var code = e.keyCode || e.which;
				if (code == '9')$('#jqGridIcd9cm_ilsave').click();
				// addmore_jqgridIcd9cm.state = true;
				// $('#jqGridIcd9cm_ilsave').click();
			});
			$("#jqGridIcd9cm input[type='text']").on('focus',function(){
				$("#jqGridIcd9cm input[type='text']").parent().removeClass( "has-error" );
				$("#jqGridIcd9cm input[type='text']").removeClass( "error" );
			});
		},
		aftersavefunc: function (rowid, response, options) {
			// if(addmore_jqgridIcd9cm.state == true)addmore_jqgridIcd9cm.more=true;	//only addmore after save inline
			addmore_jqgridIcd9cm.more = true;
			//state true maksudnyer ada isi, tak kosong
			refreshGrid('#jqGridIcd9cm',urlParam_icd9cm,'add_icd9cm');
			errorField.length=0;
			$("#jqGridPagerDelete_Icd9cm,#jqGridPagerRefresh_Icd9cm").show();
		},
		errorfunc: function(rowid,response){
			var data = JSON.parse(response.responseText)
			// $('#p_error').text(response.responseText);
			err_reroll_icd9cm.old_data = data.request;
			err_reroll_icd9cm.error = true;
			err_reroll_icd9cm.errormsg = data.errormsg;
			refreshGrid('#jqGridIcd9cm',urlParam_icd9cm,'add_icd9cm');
		},
		beforeSaveRow: function (options, rowid) {
			$('#p_error').text('');
			if(errorField.length>0)return false;
			
			let data = $('#jqGridIcd9cm').jqGrid ('getRowData', rowid);
			console.log(data);
			
			check_cust_rules_Icd9cm();
			let editurl = "./icd9cm/form?"+
				$.param({
					action: 'icd9cm_save',
				});
			$("#jqGridIcd9cm").jqGrid('setGridParam', { editurl: editurl });
		},
		afterrestorefunc : function( response ) {
			refreshGrid('#jqGridIcd9cm',urlParam_icd9cm,'add_icd9cm');
			$("#jqGridPagerDelete_Icd9cm,#jqGridPagerRefresh_Icd9cm").show();
		},
		errorTextFormat: function (data) {
			alert(data);
		}
	};
	
	var myEditOptions_edit_Icd9cm = {
		keys: true,
		extraparam:	{
			"_token": $("#_token").val()
		},
		oneditfunc: function (rowid) {
			$('#jqGridIcd9cm').data('lastselrow',rowid);
			$("#jqGridPagerDelete_Icd9cm,#jqGridPagerRefresh_Icd9cm").hide();
			$("input[name='mmacode']").attr('disabled','disabled');
			$("input[name='description']").keydown(function(e) {	//when click tab at last column in header, auto save
				var code = e.keyCode || e.which;
				if (code == '9')$('#jqGridIcd9cm_ilsave').click();
				// addmore_jqgridIcd9cm.state = true;
				// $('#jqGridIcd9cm_ilsave').click();
			});
			$("#jqGridIcd9cm input[type='text']").on('focus',function(){
				$("#jqGridIcd9cm input[type='text']").parent().removeClass( "has-error" );
				$("#jqGridIcd9cm input[type='text']").removeClass( "error" );
			});
		},
		aftersavefunc: function (rowid, response, options) {
			if(addmore_jqgridIcd9cm.state == true)addmore_jqgridIcd9cm.more=true;	//only addmore after save inline
			//state true maksudnyer ada isi, tak kosong
			refreshGrid('#jqGridIcd9cm',urlParam_icd9cm,'edit_icd9cm');
			errorField.length=0;
			$("#jqGridPagerDelete_Icd9cm,#jqGridPagerRefresh_Icd9cm").show();
		},
		errorfunc: function(rowid,response){
			$('#p_error').text(response.responseText);
			refreshGrid('#jqGridIcd9cm',urlParam_icd9cm,'edit_icd9cm');
		},
		beforeSaveRow: function (options, rowid) {
			$('#p_error').text('');
			if(errorField.length>0)return false;
			
			let data = $('#jqGridIcd9cm').jqGrid ('getRowData', rowid);
			// console.log(data);
			
			check_cust_rules_Icd9cm();
			let editurl = "./icd9cm/form?"+
				$.param({
					action: 'icd9cm_edit',
				});
			$("#jqGridIcd9cm").jqGrid('setGridParam', { editurl: editurl });
		},
		afterrestorefunc : function( response ) {
			refreshGrid('#jqGridIcd9cm',urlParam_icd9cm,'edit_icd9cm');
			$("#jqGridPagerDelete_Icd9cm,#jqGridPagerRefresh_Icd9cm").show();
		},
		errorTextFormat: function (data) {
			alert(data);
		}
	};
	
	//////////////////////////////////////start grid pager//////////////////////////////////////
	$("#jqGridIcd9cm").inlineNav('#jqGridPagerIcd9cm', {
		add: true,
		edit: true,
		cancel: true,
		//to prevent the row being edited/added from being automatically cancelled once the user clicks another row
		restoreAfterSelect: false,
		addParams: {
			addRowParams: myEditOptions_Icd9cm
		},
		editParams: myEditOptions_edit_Icd9cm
	}).jqGrid('navButtonAdd', "#jqGridPagerIcd9cm", {
		id: "jqGridPagerDelete_Icd9cm",
		caption: "", cursor: "pointer", position: "last",
		buttonicon: "glyphicon glyphicon-trash",
		title: "Delete Selected Row",
		onClickButton: function () {
			selRowId = $("#jqGridIcd9cm").jqGrid('getGridParam', 'selrow');
			if (!selRowId) {
				bootbox.alert('Please select row');
			} else {
				bootbox.confirm({
					message: "Are you sure you want to delete this row?",
					buttons: {
						confirm: { label: 'Yes', className: 'btn-success', }, cancel: { label: 'No', className: 'btn-danger' }
					},
					callback: function (result) {
						if (result == true) {
							param = {
								_token: $("#_token").val(),
								action: 'icd9cm_del',
								mmacode: $('#mmacode').val(),
								idno: selrowData('#jqGridIcd9cm').idno,
							}
							$.post( "./icd9cm/form?"+$.param(param),{oper:'del_icd9cm'}, function( data ){
							}).fail(function (data) {
								//////////////////errorText(dialog,data.responseText);
							}).done(function (data) {
								refreshGrid("#jqGridIcd9cm", urlParam_icd9cm);
							});
						}else{
							$("#jqGridPagerDelete_Icd9cm,#jqGridPagerRefresh_Icd9cm").show();
						}
					}
				});
			}
		},
	}).jqGrid('navButtonAdd', "#jqGridPagerIcd9cm", {
		id: "jqGridPagerRefresh_Icd9cm",
		caption: "", cursor: "pointer", position: "last",
		buttonicon: "glyphicon glyphicon-refresh",
		title: "Refresh Table",
		onClickButton: function () {
			refreshGrid("#jqGridIcd9cm", urlParam_icd9cm);
		},
	});
	//////////////////////////////////////////end grid//////////////////////////////////////////
	
	///////////////////////handle searching, its radio button and toggle ///////////////////////
	populateSelect2('#jqGridIcd9cm', '#searchForm');
	searchClick2('#jqGridIcd9cm', '#searchForm', urlParam_icd9cm);
	////////////////////////add field into param, refresh grid if needed////////////////////////
	addParamField('#jqGridIcd9cm', true, urlParam_icd9cm);
	/////////////////////////////////////////icd9cm ends/////////////////////////////////////////
	
	$("#jqGridIcd9cmCat").jqGrid ('setGridWidth', Math.floor($("#jqGrid_icd9cm")[0].offsetWidth-$("#jqGrid_icd9cm")[0].offsetLeft-800));
	$("#jqGridIcd9cm").jqGrid ('setGridWidth', Math.floor($("#jqGrid_icd9cm")[0].offsetWidth-$("#jqGrid_icd9cm")[0].offsetLeft-800));
	
	function err_reroll(jqgridname,data_array){
		this.jqgridname = jqgridname;
		this.data_array = data_array;
		this.error = false;
		this.errormsg = 'asdsds';
		this.old_data;
		this.reroll=function(){
			$('#p_error').text(this.errormsg);
			var self = this;
			$(this.jqgridname+"_iladd").click();
			
			this.data_array.forEach(function(item,i){
				$(self.jqgridname+' input[name="'+item+'"]').val(self.old_data[item]);
			});
			this.error = false;
		}
	}
});
		