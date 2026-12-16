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

@endsection


@section('scripts')
	<script src="js/hisdb/pat_mgmt/preepis_apprv.js?v=1.22"></script>
@endsection