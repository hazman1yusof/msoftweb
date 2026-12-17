@extends('layouts.main')

@section('title', 'Preepis Approved')

@section('style')

.panel-heading.collapsed .fa-angle-double-up,
.panel-heading .fa-angle-double-down {
  display: none;
}

.panel-heading.collapsed .fa-angle-double-down,
.panel-heading .fa-angle-double-up {
  display: inline-block;
}

i.fa {
  cursor: pointer;
  float: right;
 <!--  margin-right: 5px; -->
}

.collapsed ~ .panel-body {
  padding: 0;
}

div.noti > li{
	color:red;
}

.clearfix {
	overflow: auto;
}

.whtspc_wrap{
	white-space: pre-wrap !important;
}

div#fail_msg{
  padding-left: 40px;
  padding-bottom: 10px;
  color: darkred;
}

div.data_info div.col-md-2{
	width: 20%;
}

table#jqGrid2 a.input-group-addon.btn.btn-primary{
	padding: 2px !important;
}

.button_field_title{
	margin-top: -4px;
    padding: 4px 15px;
    border-right: 1px #c1c1c1 solid;
}

.frozen-div{overflow:hidden;}

#more {display: none;}

@endsection

@section('body')
	
	<!--***************************** Search + table *****************************-->
	<div class='row'>
  	<div class="panel panel-default" style="margin-top: 10px;">
			<div class="panel-heading heading_panel_" style="height: 50px;">List Of Patient to be Approved
				<button 
					type="button" 
					class="btn btn-primary btn-sm" 
					id="but_post_jq"
					style="float:right;">
					APPROVED
				</button>
				<button 
					type="button" 
					class="btn btn-warning btn-sm" 
					id="but_post_jq_pp"
					style="float:right; margin-right: 10px;">
					PENDING FOR PAYMENT
				</button>
				<button 
					type="button" 
					class="btn btn-default btn-sm" 
					id="ar_statement"
					style="float:right; margin-right: 10px;">
					Statement
				</button>
			</div>
  		<div class="panel-body">
  			<div class='col-md-12' style="padding:0 0 15px 0">
  				<table id="jqGrid" class="table table-striped"></table>
  				<div id="jqGridPager"></div>
				</div>
  		</div>
		</div>
	</div>

	<div id="dialog_remarks" title="Remarks">
		<div class="panel panel-default">
		<div class="panel-body">
			<textarea id='remarks2' name='remarks2' rows='6' class="form-control input-sm" style="width:100%;"></textarea>
		</div>
		</div>
	</div>
	
	<div id="ARStatementDialog" title="Statement">
		<div class="panel panel-default">
			<!-- <div class="panel-heading">Statement Listing</div> -->
			<div class="panel-body">
				<form class='form-horizontal' style='width:99%' id='formARStatement'>
					<input type="hidden" name="action">
					
					<div class="form-group">
						<div class="col-md-6">
							<label class="control-label" for="Scol">Debtor From</label>
							<div class='input-group'>
								<input id="debtorcode_from" name="debtorcode_from" type="text" class="form-control input-sm" autocomplete="off" value="">
								<a class='input-group-addon btn btn-primary'><span class='fa fa-ellipsis-h'></span></a>
							</div>
							<span class="help-block"></span>
						</div>
						
						<div class="col-md-6">
							<label class="control-label" for="Scol">Debtor To</label>
							<div class='input-group'>
								<input id="debtorcode_to" name="debtorcode_to" type="text" class="form-control input-sm" autocomplete="off" data-validation="required" data-validation-error-msg="Please Enter Value" value="ZZZ">
								<a class='input-group-addon btn btn-primary'><span class='fa fa-ellipsis-h'></span></a>
							</div>
							<span class="help-block"></span>
						</div>
					</div>
					
					<div class="form-group">
						<!-- <div class="col-md-6">
							<label class="control-label" for="Scol">From</label>
							<input id="datefr" name="datefr" type="date" maxlength="12" class="form-control input-sm" data-validation="required" value="{{Carbon\Carbon::now()->format('Y-m-d')}}">
						</div> -->
						<div class="col-md-6">
							<label class="control-label" for="Scol">DATE</label>
							<input id="dateto" name="dateto" type="date" maxlength="12" class="form-control input-sm" data-validation="required" value="{{Carbon\Carbon::now()->format('Y-m-d')}}">
						</div>
					</div>
				</form>
			</div>
		</div>
	</div>

@endsection


@section('scripts')
	<script src="js/hisdb/pat_mgmt/preepis_apprv.js?v=1.22"></script>
@endsection