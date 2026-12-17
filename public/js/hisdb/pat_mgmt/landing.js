var preepisode;
$(".preloader").fadeOut();

var bootgrid_last_rowid = 0;

if(mr_flag == 0){
    var grid = $("#grid-command-buttons").bootgrid({
            selection: false,
            rowSelect: true,
            columnSelection: false,
            ajax: true,
            ajaxSettings: {
                method: "GET",
                cache: false
            },
            multiSelect: false,
            searchSettings: {
                delay: 350,
                characters: 1
            },
            post: function ()
            {    
                Stext = $('.search-field').val();
                Scol = $('#Scol').val();
                table_status_search =  $('input:radio[name=table_status_search]:checked').val();

                if(Stext.trim() != ''){

                    var split = Stext.split(" "),_searchCol=[],_searchVal=[];
                    $.each(split, function( index, value ) {
                        _searchCol.push(Scol);
                        _searchVal.push('%'+value+'%');
                    });

                }

                let _page = $("#grid-command-buttons").bootgrid("getCurrentPage");
                let lastMrn = null;
                let lastidno = null;

                if($("#load_from_addupd").data('info') == "true" && $("#load_from_addupd").data('oper') == "add"){
                    _page = 1;
                    lastMrn = $("#lastMrn").val();
                    lastidno = $("#lastidno").val();
                }

                if(table_status_search!='all' && $('#curpat').val() == 'true'){
                    _page = 1;
                }

                return {
                    lastMrn:lastMrn,
                    lastidno:lastidno,
                    page: _page,
                    searchCol:_searchCol,
                    searchVal:_searchVal,
                    table_status_search:table_status_search,
                    table_name:'hisdb.pat_mast',
                    field:'*',
                    _token: $('#csrf_token').val(),
                };
            },
            // url:undefined,
            url: "pat_mast/post_entry?action=get_patient_list&epistycode="+$("#epistycode").val()+"&curpat="+$("#curpat").val()+"&PatClass="+$("#PatClass").val(),
            formatters: {
                "col_add": function (column,row) {
                    var retval = "<button title='Address' type='button' class='btn btn-xs btn-default btn-md command-add' data-row-id=\"" + row.MRN + "\"  name=\"cmd_add" + row.MRN + "\" data-telhp=\"" + row.telhp + "\"data-telh=\"" + row.telh + "\"data-Address1=\"" + row.Address1 + "\"data-Address2=\"" + row.Address2 + "\"data-Address3=\"" + row.Address3 + "\"data-Postcode=\"" + row.Postcode + "\"data-OffAdd1=\"" + row.OffAdd1 + "\"data-OffAdd2=\"" + row.OffAdd2 + "\"data-OffAdd3=\"" + row.OffAdd3 + "\"data-OffPostcode=\"" + row.OffPostcode + "\"data-pAdd1=\"" + row.pAdd1 + "\"data-pAdd2=\"" + row.pAdd2 + "\"data-pAdd3=\"" + row.pAdd3 + "\"data-pPostCode=\"" + row.pPostCode + "\" ><span class=\"glyphicon glyphicon-home\" aria-hidden=\"true\"></span></button>";
                    if($('#curpat').val() == 'false'){
                        if(row.PatStatus == 1 && row.q_epistycode=='IP'){
                            retval+="&nbsp;<a class='btn btn-xs btn-default'><img src='img/warded.png' width='16' title='In Patient'></a>";
                        }else if(row.PatStatus == 1 && row.q_epistycode=='OP'){
                            retval+="&nbsp;<a class='btn btn-xs btn-default'><img src='img/op.png' width='15' title='Out Patient'></a>";
                        }else if(row.PatStatus == 1 && row.q_epistycode=='DP'){
                            retval+="&nbsp;<a class='btn btn-xs btn-default'><img src='img/warded.png' width='16' title='Day Patient'></a>";
                        }else if(row.PatStatus == 1 && row.q_epistycode=='OTC'){
                            retval+="&nbsp;<a class='btn btn-xs btn-default'><img src='img/op.png' width='16' title='OTC'></a>";
                        }
                    }
                    return retval;
                },
                "col_mrn": function (column,row) {
                    return ('000000' + row.MRN).slice(-7); // +"<span class='episno_span'>"+ row.Episno +"</span>"
                },
                "col_reg": function (column,row) {
                    var retval = `<div style="padding-bottom:20px">`+row.reg_date+`</div>`;

                    if($('#curpat').val() == 'true'){
                        retval = retval+icon_value(row);
                    }

                    return retval;
                },
                "col_dob": function (column,row) {
                    var birthday = new Date(row.DOB);
                    return (isNaN(birthday.getFullYear()) ? '' : moment(birthday).format('DD/MM/YYYY'));
                },
                "col_age": function (column,row) {
                    var birthday = new Date(row.DOB);
                    return (isNaN(birthday)) ? '' : moment().diff(birthday, 'years',false);;
                },
                "col_disc": function (column,row) {
                    var retval;
                    if(row.ward_dischargedt != null){
                        retval="&nbsp;<a class=''><img src='img/warddisc.png' width='35' title='In Patient'></a>";
                    }else{
                        retval="";
                    }
                    return retval;
                },
                "col_preg": function (column,row) {
                    var retval;
                    if(row.pregnant == 1){
                        retval="&nbsp;<a class='btn btn-xs btn-default'><img src='img/pregnant.png' width='25' title='In Patient'></a>";
                    }else{
                        retval="";
                    }
                    return retval;
                },
                "commands": function (column,row) {
                    let rowid = row.idno;//just for specify each row
                    let retval = '';
                    // if(row.q_epistycode == '' || row.q_epistycode == undefined){

                    if($('#curpat').val() == 'false'){
                        retval = "<span style='float: right;'><button title='Edit' type='button' class='btn btn-xs btn-warning btn-md command-edit' data-row-id=\"" + rowid + "\"  id=\"cmd_edit" + row.MRN + "\"><span class='glyphicon glyphicon-edit' aria-hidden='true'></span></button> " +
                               "<div class='btn-group'><button title='Episode' type='button' class='btn btn-xs btn-danger btn-md command-episode' data-row-id=\"" + rowid + "\" data-mrn=\"" + row.MRN + "\" data-patstatus=\"" + row.PatStatus + "\"  id=\"cmd_history" + row.MRN + "\"><b>"+$("#epistycode_label").val()+"</b></button>"; 
                               // +

                               // "<button title='OTC Episode' type='button' class='btn btn-xs btn-danger btn-md command-otc-episode' data-row-id=\"" + rowid + "\" data-mrn=\"" + row.MRN + "\" id=\"cmd_otc" + row.MRN + "\"><b>"+$("#epistycode2").val()+"</b></button></div></span>";

                    }else{
                        if(row.q_epistycode == $("#epistycode").val() && $('#curpat').val() == 'true'){
                            retval = "<span style='float: right;'><button title='Edit' type='button' class='btn btn-xs btn-warning btn-md command-edit' data-row-id=\"" + rowid + "\"  id=\"cmd_edit" + row.MRN + "\"><span class='glyphicon glyphicon-edit' aria-hidden='true'></span></button> " +
                               "<button title='Episode' type='button' class='btn btn-xs btn-danger btn-md command-episode' data-row-id=\"" + rowid + "\" data-mrn=\"" + row.MRN + "\" data-patstatus=\"" + row.PatStatus + "\"  id=\"cmd_history" + row.MRN + "\"><b>"+$("#epistycode_label").val()+"</b></button></span>";
                        }else if(row.q_epistycode == 'DP' && $('#curpat').val() == 'true'){
                            retval = "<span style='float: right;'><button title='Edit' type='button' class='btn btn-xs btn-warning btn-md command-edit' data-row-id=\"" + rowid + "\"  id=\"cmd_edit" + row.MRN + "\"><span class='glyphicon glyphicon-edit' aria-hidden='true'></span></button> " +
                               "<button title='Episode' type='button' class='btn btn-xs btn-danger btn-md command-episode' data-row-id=\"" + rowid + "\" data-mrn=\"" + row.MRN + "\" data-patstatus=\"" + row.PatStatus + "\"  id=\"cmd_history" + row.MRN + "\"><b>"+$("#epistycode_label").val()+"</b></button></span>";
                        }else{
                            retval = "<span style='float: right;'><button title='Edit' type='button' class='btn btn-xs btn-warning btn-md command-edit' data-row-id=\"" + rowid + "\"  id=\"cmd_edit" + row.MRN + "\"><span class='glyphicon glyphicon-edit' aria-hidden='true'></span></button></span>";
                        }
                    }

                    if(mql.matches){
                        retval += `
                            <span class='m_span'><b>MRN :</b>`+show_field(row.MRN)+`</span>
                            <span class='m_span'><b>Episode :</b>`+show_field(row.Episno)+`</span>
                            <span class='m_span'><b>Name :</b>`+show_field(row.Name)+`</span>
                            <span class='m_span'><b>Doctor :</b>`+show_field(row.q_doctorname)+`</span>
                            <span class='m_span'><b>I/C :</b>`+show_field(row.Newic)+`</span>
                            <span class='m_span'><b>H/P :</b>`+show_field(row.telhp)+`</span>
                            <span class='m_span'><b>DOB :</b>`+show_field(row.DOB)+`</span>
                            <span class='m_span'><b>Sex :</b>`+show_field(row.Sex)+`</span>
                        `;
                    }

                    return retval;
                }
            }
        });
    
    grid.on("loaded.rs.jquery.bootgrid", function(){

        if(!$("#Scol").length){ //tambah search col kat atas utk search by field
            if(mql.matches){
                $(".actionBar").prepend(`
                    <select id='Scol' class='search form-group form-control'>
                        <option value='MRN'>MRN</option>
                        <option selected='true' value='Name'>Name</option>
                        <option value='Newic'>Newic</option>
                        <option value='Staffid'>Staffid</option>
                        <option value='telhp'>Handphone</option>
                        <option value='doctor'>Doctor</option>
                    </select>`);
            }else{
                $(".actionBar").prepend(`
                    <select id='Scol' class='search form-group form-control' style='width: fit-content !important;'>
                        <option value='MRN'>MRN</option>
                        <option selected='true' value='Name'>Name</option>
                        <option value='Newic'>Newic</option>
                        <option value='Staffid'>Staffid</option>
                        <option value='telhp'>Handphone</option>
                        <option value='doctor'>Doctor</option>
                    </select>`);
            }

            if($('#curpat').val() == 'true'){
                $(".actionBar").prepend(`
                    <label style="padding-right: 15px;">Status :</label>
                    <label style="padding-right: 15px;"><input type="radio" name="table_status_search" value="disc"> Discharge</label>
                    <label style="padding-right: 15px;"><input type="radio" name="table_status_search" value="all" checked> All</label>`);

                $('input:radio[name=table_status_search]').off('change');
                $('input:radio[name=table_status_search]').on('change',function(){
                    $("#grid-command-buttons").bootgrid('reload');
                });
            }
        }

        var detailRows = '';

        /* Executes after data is loaded and rendered */
        grid.find(".command-edit").on("click", function(e){
            let rowid = $(this).data("rowId");
            $('#lastrowid').val(rowid);

            let rows = $("#grid-command-buttons").bootgrid("getCurrentRows");
            var rowdata = getrow_bootgrid(rowid,rows);

            populate_patient(rowdata);
            $('#mdl_patient_info').modal({backdrop: "static"});
            $("#btn_register_patient").data("oper","edit");
            $("#btn_register_patient").data("idno",rowid);
            if(rowdata.ward != ''){
                $("#dispdept_dflt").val(rowdata.ward);
                $("#pkgdept_dflt").val(rowdata.ward);
            }
            
            desc_show.write_desc();
        }).end().find(".command-episode").on("click", function(e) {
            let rowid = $(this).data("rowId");
            $('#lastrowid').val(rowid);

            let rows = $("#grid-command-buttons").bootgrid("getCurrentRows");
            var rowdata = getrow_bootgrid(rowid,rows);

            populate_episode(rowid,rowdata);
            $('#editEpisode').modal({backdrop: "static"});
        }).end().find(".command-add").on("click", function(e) {
            var html = '';

            html = html + '<table class=\"table table-bordered\">';

            html = html + '<tr>';
            html = html + '<th width=\"25%\">Contact No</th>';
            html = html + '<th width=\"25%\">Current Address</th>';
            html = html + '<th width=\"25%\">Office Address</th>';
            html = html + '<th width=\"25%\">Home Address</th>';
            html = html + '</tr>';

            html = html + '<tr>';
            html = html + '<td valign=\"top\" align=\"left\">';
            html = html + 'Phone (Mobile): 0' + $(this).data("telhp") + '<BR/>';
            html = html + 'Phone (House): 0' + $(this).data("telh") + '<BR/>';
            html = html + '</td>';

            html = html + '<td valign=\"top\" align=\"text-left\">';
            html = html + $(this).data("address1") + '<BR/>';
            html = html + $(this).data("address2") + '<BR/>';
            html = html + $(this).data("address3") + '<BR/>';
            html = html + $(this).data("postcode");
            html = html + '</td>';

            html = html + '<td valign=\"top\" align=\"left\">';
            html = html + $(this).data("offadd1") + '<BR/>';
            html = html + $(this).data("offadd2") + '<BR/>';
            html = html + $(this).data("offadd3") + '<BR/>';
            html = html + $(this).data("offpostcode");
            html = html + '</td>';

            html = html + '<td valign=\"top\" align=\"left\">';
            html = html + $(this).data("padd1") + '<BR/>';
            html = html + $(this).data("padd2") + '<BR/>';
            html = html + $(this).data("padd3") + '<BR/>';
            html = html + $(this).data("ppostcode");
            html = html + '</td>';

            html = html + '</tr>';
            html = html + '</table>';

            detailRows = html;

            var tr = $(this).closest('tr');
            var childID = $(this).data("rowId");
            var childName = "cmd_add" + childID;
            $('[name='+childName+']').hide();

            var addDetail='';
            addDetail = '<tr ><td><a href="javascript:void(0);" class="remCF btn btn-xs btn-primary btn-md"> <span class=\"glyphicon glyphicon-minus\" aria-hidden=\"true\"></span> </a></td><td colspan=\"10\">';
            addDetail = addDetail + detailRows;
            addDetail = addDetail + '<td></tr>';

            tr.after(addDetail);

            $(".remCF").on('click',function(){
                $('[name='+childName+']').show();
                $(this).parent().parent().remove();
            });
        }).end().find("tr").on("click", function(e) {
            $("#grid-command-buttons tr").removeClass( "justbc" );
            $(e.currentTarget).addClass( "justbc" );
        });

        if($("#load_from_addupd").data('info') == "true"){
            if($("#load_from_addupd").data('oper') == "add"){
                $("table#grid-command-buttons tr:nth-child(1)").click();
            }else{
                $("table#grid-command-buttons tr[data-row-id='"+bootgrid_last_rowid+"']").eq(0).click();
            }
        }else{
            if($("#lastrowid").val() != ''){
                let gotidno = false
                $("#grid-command-buttons").bootgrid("getCurrentRows").forEach(function(e,i,a){
                    if(e.idno == bootgrid_last_rowid){
                        gotidno = true;
                    }
                });
                if(gotidno){
                    $("table#grid-command-buttons tr[data-row-id='"+$("#lastrowid").val()+"']").eq(0).click();
                }else{
                    $("table#grid-command-buttons tr:nth-child(1)").click();
                }
            }else{
                $("table#grid-command-buttons tr:nth-child(1)").click();
            }
        }
        $("#load_from_addupd").data('info','false');

        if(mql.matches){ // utk mobile
            $("#grid-command-buttons-header div.search").css("width","58%").addClass('search2');
            $("#grid-command-buttons-header select.search").css("width","35%").addClass('search2');
            $("#grid-command-buttons-header div.actions.btn-group").css("margin-top","2%").addClass('search2');
        }

        lucide.createIcons();
    });

    // grid.bootgrid("reload");
}

$(document).ready(function() {
    if(mr_flag == 1){
        var lastrowdata = getrow_bootgrid();
        populate_patient(lastrowdata);

        if($('#curpat').val() == 'true'){
            if($('#epistycode').val() == 'OP'){
                populate_wardMain(lastrowdata);

                if($('#user_doctor').val() == '1'){
                    populate_triage_currpt(lastrowdata);
                    populate_antenatal(lastrowdata);
                    populate_paediatric(lastrowdata);
                    populate_nursingnote(lastrowdata);
                    populate_clientProgNote_currpt(lastrowdata);
                    populate_clientProgNoteRef_currpt(lastrowdata);
                    populate_requestFor_currpt(lastrowdata);
                    // populate_doctorNote_currpt(lastrowdata);
                    // populate_admHandover_currpt(lastrowdata);
                    // populate_dieteticCareNotes_currpt(lastrowdata);
                    // populate_dietOrder_currpt(lastrowdata);
                }else if($('#user_nurse').val() == '1'){
                    populate_triage_currpt(lastrowdata);
                    populate_nursingnote(lastrowdata);
                    populate_clientProgNote_currpt(lastrowdata);
                    populate_clientProgNoteRef_currpt(lastrowdata);
                    populate_requestFor_currpt(lastrowdata);
                    // populate_doctorNote_currpt(lastrowdata);
                    // populate_admHandover_currpt(lastrowdata);
                    // populate_dieteticCareNotes_currpt(lastrowdata);
                    // populate_dietOrder_currpt(lastrowdata);
                }
                
                if($('#user_billing').val() == '1'){
                    populate_ordcom_currpt(lastrowdata);
                }
                
                if(lastrowdata.PatStatus == 1 ){
                    // populate_endConsult_currpt(lastrowdata);
                    populate_discharge_currpt(lastrowdata);
                }

                populate_discharge_currpt(lastrowdata);
            }else if($('#epistycode').val() == 'IP' || $('#epistycode').val() == 'DP'){
                populate_wardMain(lastrowdata);
                populate_icdprocedure(lastrowdata);
                
                if($('#user_doctor').val() == '1'){
                    populate_triageED_currpt(lastrowdata);
                    populate_nursingActionPlan(lastrowdata);
                    populate_nursingnote(lastrowdata);
                    populate_antenatal(lastrowdata);
                    populate_clientProgNote_currpt(lastrowdata);
                    populate_clientProgNoteRef_currpt(lastrowdata);
                    populate_requestFor_currpt(lastrowdata);
                    // populate_triage_currpt(lastrowdata);
                    // populate_nursAssessment_currpt(lastrowdata);
                    // populate_header_getdata(lastrowdata);
                    // populate_invHeader_getdata(lastrowdata);
                    // populate_doctorNote_currpt(lastrowdata);
                    // populate_dieteticCareNotes_currpt(lastrowdata);
                    // populate_dietOrder_currpt(lastrowdata);
                }else if($('#user_nurse').val() == '1'){
                    populate_triageED_currpt(lastrowdata);
                    populate_nursingActionPlan(lastrowdata);
                    populate_nursingnote(lastrowdata);
                    populate_clientProgNote_currpt(lastrowdata);
                    populate_clientProgNoteRef_currpt(lastrowdata);
                    populate_requestFor_currpt(lastrowdata);
                    // populate_triage_currpt(lastrowdata);
                    // populate_nursAssessment_currpt(lastrowdata);
                    // populate_header_getdata(lastrowdata);
                    // populate_invHeader_getdata(lastrowdata);
                    // populate_doctorNote_currpt(lastrowdata);
                    // populate_dieteticCareNotes_currpt(lastrowdata);
                    // populate_dietOrder_currpt(lastrowdata);
                }
                
                if($('#user_billing').val() == '1'){
                    populate_ordcom_currpt(lastrowdata);
                }
                
                populate_discharge_currpt(lastrowdata);
                // if(lastrowdata.PatStatus == 1 ){
                // }
            }
            
            if(lastrowdata.pregnant == 1){
                $('#antenatal_row,#jqGridAntenatal_c').show();
                $('#nursing_row,#jqGridTriageInfo_c').hide();
            }else{
                $('#nursing_row,#jqGridTriageInfo_c').show();
                $('#antenatal_row,#jqGridAntenatal_c').hide();
            }
            
            // if((lastrowdata.ward == null || lastrowdata.ward == "") && (lastrowdata.bednum == null || lastrowdata.bednum == "")){
            //     $('#progressnote_row,#jqGridProgress_c').hide();
            // }else{
            //     $('#progressnote_row,#jqGridProgress_c').show();
            // }
        }
    }
    
    stop_scroll_on();

    $('#tab_patient_info a:last').hide();    // hide Medical Info tab
    jQuery.validator.setDefaults({
      debug: true,
      success: "valid"
    });

    if($('#ismobile').val()=='true'){ // utk mobile
        $("#grid-command-buttons th").data('visible',false);
        $("#grid-command-buttons th[data-column-id='commands']").data('visible',true);
        $("#grid-command-buttons th[data-column-id='commands']").data('width','100%');

        $('button#btn_mykad,button#btn_biometric').hide();

        $('#mdl_patient_header').css('position','unset');
        $('#mdl_item_selector div.modal-dialog').css('width','98%');
    }else{
        $("#grid-command-buttons th").data('visible',true);
        $("#grid-command-buttons th[data-column-id='commands']").data('width','7%');
    }

    // populatecombo1();

    // $("#txt_pat_dob").blur(function(){
    //    $('#txt_pat_age').val(gettheage($(this).val()));
    //    $("#txt_pat_dob-error").detach();
    // })

    // function gettheage(dob){
    //     if(dob != ''){
    //         var day = new Date();
    //         var dob = new Date(dob);
    //         var age_val =  day.getFullYear() - dob.getFullYear();
    //         if(isNaN(age_val))return null;
    //         return age_val;
    //     }
    //     return null;
    // }

    $( "#patientBox").click(function() { // register new patient
        // let gotpat = $("#patientBox").data('gotpat');
        let oper_mykad = $("#btn_register_patient").data("oper_mykad");
        checkfpdata();

        // if(gotpat == true){
        //     $("#patientBox").data('gotpat',false);
        //     checkfpdata();
        // }

        if(oper_mykad == 'edit'){
            $("#toggle_tabNok_emr,#toggle_tabNok_pat").parent().show();
            $("#btn_register_patient").data("oper","edit");
        }else{
            $("#toggle_tabNok_emr,#toggle_tabNok_pat").parent().hide();
            $("#btn_register_patient").data("oper","add");
            $('#episno').val('1');
        }

        $('#mdl_patient_info').modal({backdrop: "static"});
        $('#PatClass').val(getUrlParameter('PatClass'));
    });

    /////////////////mykad///////////////

    $('#btn_mykad').click(function(){
        var rng = $('#userdeptcode').val()+'_'+randomString(32,'#aA');
        $("#patientBox").data('scantype','mykad');
        $("#rng").val(rng);
        // $("#mykadFPiframe").attr('src','http://mycard.test/mykad?rng='+rng);
        $("#mykadFPiframe").attr('src','./mykadFP');
        // $("#mykadFPiframe").get(0).contentWindow.setscantype('mykad');
        $('#mdl_biometric').modal('show');
    });

    $('#btn_biometric').click(function(){
        $("#patientBox").data('scantype','biometric');
        $("#mykadFPiframe").get(0).contentWindow.setscantype('biometric');
        $('#mdl_biometric').modal('show');
    });

    $("#jqGridDoctorNote_panel").on("show.bs.collapse", function(){
        $("#jqGridAddNotes").jqGrid ('setGridWidth', Math.floor($("#jqGridDoctorNote_c")[0].offsetWidth-$("#jqGridDoctorNote_c")[0].offsetLeft-228));
    });
    $("#jqGridWard_panel").on("show.bs.collapse", function(){
        $("#jqGridExam").jqGrid ('setGridWidth', Math.floor($("#jqGridWard_c")[0].offsetWidth-$("#jqGridWard_c")[0].offsetLeft-228));
    });
    $("#jqGridPaediatric_panel").on("show.bs.collapse", function(){
        $("#jqGridMedicalSurgical").jqGrid ('setGridWidth', Math.floor($("#jqGridPaediatric_c")[0].offsetWidth-$("#jqGridPaediatric_c")[0].offsetLeft-140));
    });
    $("#jqGridAntenatal_panel").on("show.bs.collapse", function(){
        $("#jqGridPrevObstetrics").jqGrid ('setGridWidth', Math.floor($("#jqGridAntenatal_c")[0].offsetWidth-$("#jqGridAntenatal_c")[0].offsetLeft-155));
        $("#jqGridCurrPregnancy").jqGrid ('setGridWidth', Math.floor($("#jqGridAntenatal_c")[0].offsetWidth-$("#jqGridAntenatal_c")[0].offsetLeft-155));
        $("#jqGridObstetricsUltrasound").jqGrid ('setGridWidth', Math.floor($("#jqGridAntenatal_c")[0].offsetWidth-$("#jqGridAntenatal_c")[0].offsetLeft-155));
    });
    
    $('button#timer_play').click(function (){
        timer_start_tbl();
        $('button#timer_play').prop('disabled',true);
        $('button#timer_stop').prop('disabled',false);
    });
    
    $('button#timer_stop').click(function (){
        timer_stop_tbl();
        $('button#timer_play').prop('disabled',false);
        $('button#timer_stop').prop('disabled',true);
    });
        
    var fetch_tbl;
    
    function timer_start_tbl(){
        $('i.arrow.fa.fa-angle-double-up').attr('data-toggle','none');
        $('i.arrow.fa.fa-angle-double-down').attr('data-toggle','none');

        fetch_tbl = setInterval(function (){
            grid.bootgrid("reload");
        }, 10000);
    }
    
    function timer_stop_tbl(){
        $('i.arrow.fa.fa-angle-double-up').attr('data-toggle','collapse');
        $('i.arrow.fa.fa-angle-double-down').attr('data-toggle','collapse');
        clearInterval(fetch_tbl);
    }

    ////////////////habis mykad///////

    if($('#curpat').val() == "false" && $("#epistycode").val() == "OP"){ // && $('#isdoctor').val() == 'false' && !Session::has('isdoctor')
        preepisode = new preepisode_init();
        preepisode.makejqgrid();
        preepisode.timer();
    }

    function preepisode_init(){
        this.urlParam_preepis;
        this.interval;

        this.refreshGrid = function(){
            refreshGrid("#jqGrid_preepis", this.urlParam_preepis);
        }

        this.makejqgrid = function(){

            this.urlParam_preepis = {
                    action:'preepisode_table',
                    url:'./pat_mast/table',
                    field: '',
                    table_name: ['hisdb.pre_episode AS pe','hisdb.pat_mast AS p'],
                    join_type : ['LEFT JOIN'],
                    join_onCol : ['pe.mrn'],
                    join_onVal : ['p.mrn'],
                    fixPost:'true',
                    filterCol:['pe.compcode','pe.apptdate','pe.episactive'],
                    filterVal:['session.compcode','raw.CURDATE()',0],
                }

            $("#jqGrid_preepis").jqGrid({
                datatype: "local",
                colModel: [
                    { label: 'MRN', name: 'mrn' , width: 5, formatter: padzero, unformat: unpadzero},
                    { label: 'Name', name: 'Name' , width: 10, classes: 'wrap'},
                    { label: 'Newic', name: 'Newic', width: 10 },
                    { label: 'apptidno', name: 'apptidno', hidden: true},
                    { label: 'Handphone', name: 'telhp' , width: 7},
                    { label: 'Episno', name: 'episno', width: 3 , formatter: pre_episode_episno},
                    { label: 'Birth Date', name: 'DOB', width: 5 },
                    { label: 'Sex', name: 'sex', width: 3 },
                    { label: 'Remark', name: 'remarks', width: 10 , classes: 'wrap'},
                    { label: 'Status', name: 'episstatus', width: 9 },
                    { label: 'Authorise', name: 'lastuser', width: 8 },
                    { label: 'Info &nbsp;&nbsp;&nbsp;&nbsp; Type', name: 'action', width: 8, formatter:formataction , classes: 'td_nowhitespace'},
                    { label: 'idno', name: 'idno', hidden:true},
                ],
                autowidth: true,
                multiSort: true,
                viewrecords: true,
                loadonce: false,
                viewrecords: false,
                width: 900,
                height: 200, 
                rowNum: 30,
                pager: "#jqGridPager_preepis",
                onSelectRow:function(rowid, selected){
                },
                beforeProcessing: function(data, status, xhr){
                    data.rows.forEach(function(e,i,a){
                        e.action=e.mrn+','+e.episno+','+e.apptidno;
                    })
                },
                loadComplete: function(data){
                    $("#jqGrid_preepis .preepis_bio").on('click',{data:this},preepis_bio_click);
                    $("#jqGrid_preepis .preepis_epis").on('click',{data:this},preepis_epis_click);

                },
                ondblClickRow: function(rowid, iRow, iCol, e){
                },
                gridComplete: function () {
                    $('#jqGrid_preepis_ilsave').hide();
                },
            });

            addParamField('#jqGrid_preepis', false, this.urlParam_preepis);
            $("#jqGrid_preepis").inlineNav('#jqGridPager_preepis', {
                add: false,
                edit: false,
                cancel: false,
            }).jqGrid('navButtonAdd', "#jqGridPager_preepis", {   
                id: "jqGrid_preepis_pagerRefresh", 
                caption: "", cursor: "pointer", position: "last",   
                buttonicon: "glyphicon glyphicon-refresh",  
                title: "Refresh Table", 
                onClickButton: function () {
                    refreshGrid("#jqGrid_preepis", self.urlParam_preepis); 
                },  
            });

            var self = this;
            $("#tabpreepis").on("shown.bs.collapse", function(){
                $("#jqGrid_preepis").jqGrid ('setGridWidth', Math.floor($("#jqGrid_preepis_c")[0].offsetWidth-$("#jqGrid_preepis_c")[0].offsetLeft-0));
                refreshGrid("#jqGrid_preepis", self.urlParam_preepis);
            });


            function formataction(cellvalue, options, rowObject){
                let mrn = cellvalue.split(',')[0];
                let episno = cellvalue.split(',')[1];
                let apptidno = cellvalue.split(',')[2];
                let idno = rowObject.idno;
                let epistycode = $('#epistycode').val();
                let episstatus = rowObject.episstatus;

                let return_val = "";

                if(mrn != "00000"){
                    return_val+=`
                        <button title="Edit" type="button" class="btn btn-xs btn-warning btn-md command-edit preepis_bio" data-mrn=`+mrn+` data-idno=`+idno+` data-episno=`+episno+` data-apptidno=`+apptidno+`><span class="glyphicon glyphicon-edit" aria-hidden="true"></span></button>
                        &nbsp;&nbsp;
                    `
                }else{
                    return_val+=`
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    `
                }

                if(apptidno == 'null' || apptidno == ''){
                    if(episstatus == 'PENDING APPROVAL' || episstatus == 'PENDING PAYMENT'){

                    }else{
                        return_val+=`
                            <button title="Episode" type="button" class="btn btn-xs btn-danger btn-md command-episode preepis_epis" data-mrn=`+mrn+` data-idno=`+idno+` data-episno=`+episno+` data-apptidno=`+apptidno+`><b>&nbsp;`+epistycode+`&nbsp;</b></button>
                        `;
                    }
                }else{
                   return_val+=`
                        <button title="Episode" type="button" class="btn btn-xs btn-danger btn-md command-episode preepis_epis" data-mrn=`+mrn+` data-idno=`+idno+` data-episno=`+episno+` data-apptidno=`+apptidno+`><b>`+epistycode+`</b></button>
                    `; 
                }

                if(mrn == "00000"){
                    return_val+=`
                        &nbsp;&nbsp;<button title="Add" type="button" class="btn btn-xs btn-warning btn-md command-edit preepis_bio" data-mrn=`+mrn+` data-idno=`+idno+` data-episno=`+episno+` data-apptidno=`+apptidno+`>&nbsp;R&nbsp;</button>
                    `;
                }

                return return_val;

                
                // <button title="OTC Episode" type="button" class="btn btn-xs btn-danger btn-md command-otc-episode preepis_otc" data-mrn=`+mrn+` data-episno=`+episno+`><b>DC</b></button>
            }

            function preepis_epis_click(event){
                var button = $(event.currentTarget);
                var mrn = button.data('mrn');
                var episno = button.data('episno');
                var apptidno = button.data('apptidno');
                var idno = button.data('idno');

                $("#preepisidno_epis").val(idno);
                $("#apptidno_epis").val(apptidno);
                $("#episode_oper").val('add');

                var param={
                    action:'preepisode_epis',
                    url:'./pat_mast/table',
                    mrn:mrn,
                    episno:episno,
                    table_name:['hisdb.pre_episode AS pe','hisdb.pat_mast AS p'],
                    join_type : ['LEFT JOIN'],
                    join_onCol : ['pe.mrn'],
                    join_onVal : ['p.mrn'],
                    // fixPost:'true',
                    filterCol:['pe.compcode','pe.mrn','pe.episno'],
                    filterVal:['session.compcode',mrn,episno],
                };

                $.get( "./pat_mast/table?"+$.param(param), function( data ) {

                },'json').done(function(data) {

                    if(data.rows.length > 0){

                        $('#editEpisode').modal({backdrop: "static"});

                        var episdata = data.rows[0];
                        $('#mrn_episode').val(episdata.MRN);
                        $('#txt_epis_name').text(episdata.Name);
                        $('#txt_epis_mrn').val(('0000000' + episdata.MRN).slice(-7));

                        $('#txt_epis_dept').val($('#userdeptdesc').val());
                        $('#hid_epis_dept').val($('#userdeptcode').val());
                        $('#txt_epis_bill_type').val($('#billtype_def_desc').val());
                        $('#hid_epis_bill_type').val($('#billtype_def_code').val());

                        $('#txt_epis_date').val(moment().format('DD/MM/YYYY'));
                        $('#txt_epis_time').val(moment().format('hh:mm:ss'));
                        $('#txt_epis_no').val(episdata.episno + 1);
                        $('#txt_epis_type').val($("#epistycode").val());
                        $('#btn_epis_payer').data('mrn',episdata.MRN);
                        if(episdata.Sex == "M"){
                            $('#cmb_epis_pregnancy').val('Non-Pregnant');
                            $('#cmb_epis_pregnancy').prop("disabled", true);
                        }else{
                            $('#cmb_epis_pregnancy').prop("disabled", false);
                        }

                        $('#hid_epis_case').val(episdata.case_code);
                        $('#hid_epis_doctor').val(episdata.admdoctor);
                        
                        $("#toggle_tabDoctor,#toggle_tabBed,#toggle_tabNok,#toggle_tabPayer,#toggle_tabDeposit").parent().hide();

                        epis_desc_show.write_desc();

                    }else{
                        alert('MRN not found')
                    }


                }).error(function(data){

                });
            }

            function preepis_bio_click(event){
                var button = $(event.currentTarget);
                var mrn = button.data('mrn');
                var apptidno = button.data('apptidno');
                var idno = button.data('idno');

                if(mrn != '00000'){
                    var param={
                        action:'get_value_default',
                        url:'./util/get_value_default',
                        field:"*",
                        table_name:'hisdb.pat_mast',
                        filterCol:['compcode','mrn'],filterVal:['session.compcode',mrn]
                    };
                }else{
                    var param={
                        action:'get_preepis_data',
                        url:'./get_preepis_data',
                        apptidno:apptidno,
                        idno:idno
                    };
                }

                

                $.get( param.url+"?"+$.param(param), function( data ) {

                },'json').done(function(data) {

                    if(data.rows.length > 0){

                        var episdata = data.rows[0];

                        populate_patient(episdata);
                        desc_show.write_desc();
                        $('#mdl_patient_info').modal({backdrop: "static"});

                        if(episdata.idno){//kalau dah ada mrn
                            $("#btn_register_patient").data("oper","edit");
                            $("#btn_register_patient").data('idno',episdata.idno);
                        }else{//kalau belum ada mrn
                            $('#PatClass').val(getUrlParameter('PatClass'));
                            $("#btn_register_patient").data("oper","add");
                            $("#func_after_pat").val('save_preepis');
                            $("#apptidno_pat").val(apptidno);
                        }

                    }else{
                        alert('MRN not found')
                    }


                }).error(function(data){

                });
            }
        }

        this.timer = function(){
            this.interval = setInterval(check_preepis_count, 5000);
        }

        function check_preepis_count(){
            var param={
                action:'check_preepis_count',
            };

            $.get( "./pat_mast/table?"+$.param(param), function( data ) {

            },'json').done(function(data) {
                if(data.records > 0){
                    $('#preepis_count').text(data.records);
                }else{
                    $('#preepis_count').text(0);
                }
            }).error(function(data){

            });
            
        }

        function pre_episode_episno(cellvalue, options, rowObject){
            return Number(cellvalue)+1;
        }
    }

    $('#mdl_accomodation').on('show.bs.modal', function () {
        $(this).css('z-index',120);
        var accomodation_selecter_ = new accomodation_selecter();
    });

    $("#doctornote_bpgraph").click(function(){
        var lastrowdata = getrow_bootgrid();
        window.open('./bpgraph?mrn='+lastrowdata.MRN+'&episno='+lastrowdata.Episno, '_blank');
    });

    $("#doctornote_iograph").click(function(){
        var lastrowdata = getrow_bootgrid();
        window.open('./iograph?mrn='+lastrowdata.MRN+'&episno='+lastrowdata.Episno, '_blank');
    });

    if(mr_flag == 1){
        $('div.btn-group.btn-group-sm').hide();
        $('table.ui-pager-table').hide();
    }

    if(mr_flag == 0){

        grid.on("click.rs.jquery.bootgrid", function (e,c,r){
            bootgrid_last_rowid = $("#grid-command-buttons tr.justbc").data("row-id");
            let rows = $("#grid-command-buttons").bootgrid("getCurrentRows");
            var lastrowdata = getrow_bootgrid(bootgrid_last_rowid,rows);
            $('#lastrowid').val(bootgrid_last_rowid);
            hide_all_panel();
            if($('#curpat').val() == 'true'){
                if($('#epistycode').val() == 'OP'){
                    populate_wardMain(lastrowdata);

                    if($('#user_doctor').val() == '1'){
                        populate_triage_currpt(lastrowdata);
                        populate_antenatal(lastrowdata);
                        populate_paediatric(lastrowdata);
                        populate_nursingnote(lastrowdata);
                        populate_clientProgNote_currpt(lastrowdata);
                        populate_clientProgNoteRef_currpt(lastrowdata);
                        populate_requestFor_currpt(lastrowdata);
                        // populate_doctorNote_currpt(lastrowdata);
                        // populate_admHandover_currpt(lastrowdata);
                        // populate_dieteticCareNotes_currpt(lastrowdata);
                        // populate_dietOrder_currpt(lastrowdata);
                    }else if($('#user_nurse').val() == '1'){
                        populate_triage_currpt(lastrowdata);
                        populate_nursingnote(lastrowdata);
                        populate_clientProgNote_currpt(lastrowdata);
                        populate_clientProgNoteRef_currpt(lastrowdata);
                        populate_requestFor_currpt(lastrowdata);
                        // populate_doctorNote_currpt(lastrowdata);
                        // populate_admHandover_currpt(lastrowdata);
                        // populate_dieteticCareNotes_currpt(lastrowdata);
                        // populate_dietOrder_currpt(lastrowdata);
                    }
                    
                    if($('#user_billing').val() == '1'){
                        populate_ordcom_currpt(lastrowdata);
                    }
                    
                    if(lastrowdata.PatStatus == 1 ){
                        // populate_endConsult_currpt(lastrowdata);
                        populate_discharge_currpt(lastrowdata);
                    }

                    populate_discharge_currpt(lastrowdata);
                }else if($('#epistycode').val() == 'IP' || $('#epistycode').val() == 'DP'){
                    populate_wardMain(lastrowdata);
                    
                    if($('#user_doctor').val() == '1'){
                        populate_triageED_currpt(lastrowdata);
                        populate_nursingActionPlan(lastrowdata);
                        populate_nursingnote(lastrowdata);
                        populate_antenatal(lastrowdata);
                        populate_clientProgNote_currpt(lastrowdata);
                        populate_clientProgNoteRef_currpt(lastrowdata);
                        populate_requestFor_currpt(lastrowdata);
                        // populate_triage_currpt(lastrowdata);
                        // populate_nursAssessment_currpt(lastrowdata);
                        // populate_header_getdata(lastrowdata);
                        // populate_invHeader_getdata(lastrowdata);
                        // populate_doctorNote_currpt(lastrowdata);
                        // populate_dieteticCareNotes_currpt(lastrowdata);
                        // populate_dietOrder_currpt(lastrowdata);
                    }else if($('#user_nurse').val() == '1'){
                        populate_triageED_currpt(lastrowdata);
                        populate_nursingActionPlan(lastrowdata);
                        populate_nursingnote(lastrowdata);
                        populate_clientProgNote_currpt(lastrowdata);
                        populate_clientProgNoteRef_currpt(lastrowdata);
                        populate_requestFor_currpt(lastrowdata);
                        // populate_triage_currpt(lastrowdata);
                        // populate_nursAssessment_currpt(lastrowdata);
                        // populate_header_getdata(lastrowdata);
                        // populate_invHeader_getdata(lastrowdata);
                        // populate_doctorNote_currpt(lastrowdata);
                        // populate_dieteticCareNotes_currpt(lastrowdata);
                        // populate_dietOrder_currpt(lastrowdata);
                    }
                    
                    if($('#user_billing').val() == '1'){
                        populate_ordcom_currpt(lastrowdata);
                    }
                    
                    populate_discharge_currpt(lastrowdata);
                    // if(lastrowdata.PatStatus == 1 ){
                    // }
                }
                
                if(lastrowdata.pregnant == 1){
                    $('#antenatal_row,#jqGridAntenatal_c').show();
                    $('#nursing_row,#jqGridTriageInfo_c').hide();
                }else{
                    $('#nursing_row,#jqGridTriageInfo_c').show();
                    $('#antenatal_row,#jqGridAntenatal_c').hide();
                }
                
                // if((lastrowdata.ward == null || lastrowdata.ward == "") && (lastrowdata.bednum == null || lastrowdata.bednum == "")){
                //     $('#progressnote_row,#jqGridProgress_c').hide();
                // }else{
                //     $('#progressnote_row,#jqGridProgress_c').show();
                // }
            }
        });

        // var textfield_modal = new textfield_modal();
        // textfield_modal.ontabbing();
        // textfield_modal.checking();
        // textfield_modal.clicking();

        if($('#epistycode').val() == 'OP'){
            var epis_desc_show = new loading_desc_epis([
                {code:'#hid_epis_dept',desc:'#txt_epis_dept',id:'regdept'},
                {code:'#hid_epis_source',desc:'#txt_epis_source',id:'regsource'},
                {code:'#hid_epis_case',desc:'#txt_epis_case',id:'case'},
                {code:'#hid_epis_doctor',desc:'#txt_epis_doctor',id:'doctor'},
                {code:'#hid_epis_fin',desc:'#txt_epis_fin',id:'epis_fin'},
                {code:'#hid_epis_payer',desc:'#txt_epis_payer',id:'epis_payer'},
                {code:'#hid_epis_bill_type',desc:'#txt_epis_bill_type',id:'bill_type'},
                {code:'#hid_newgl_occupcode',desc:'#txt_newgl_occupcode',id:'newgl_occupcode'},
                {code:'#hid_newgl_relatecode',desc:'#txt_newgl_relatecode',id:'newgl_relatecode'}
            ]);
        }else if($('#epistycode').val() == 'IP' || $('#epistycode').val() == 'DP'){
            var epis_desc_show = new loading_desc_epis([
                {code:'#hid_epis_dept',desc:'#txt_epis_dept',id:'regdept'},
                {code:'#hid_epis_source',desc:'#txt_epis_source',id:'regsource'},
                {code:'#hid_epis_case',desc:'#txt_epis_case',id:'case'},
                {code:'#hid_epis_doctor',desc:'#txt_epis_doctor',id:'doctor'},
                {code:'#hid_epis_bed',desc:'#txt_epis_bed',id:'epis_bed'},//ada bed pada IP
                {code:'#hid_epis_fin',desc:'#txt_epis_fin',id:'epis_fin'},
                {code:'#hid_epis_payer',desc:'#txt_epis_payer',id:'epis_payer'},
                {code:'#hid_epis_bill_type',desc:'#txt_epis_bill_type',id:'bill_type'},
                {code:'#hid_newgl_occupcode',desc:'#txt_newgl_occupcode',id:'newgl_occupcode'},
                {code:'#hid_newgl_relatecode',desc:'#txt_newgl_relatecode',id:'newgl_relatecode'},
                {code:'#hid_newgl_corpcomp',desc:'#txt_newgl_corpcomp',id:'newgl_corpcomp'}
                // {code:'',desc:'',id:'bed_dept'},
                // {code:'',desc:'',id:'bed_ward'}
            ]);
        }

        epis_desc_show.load_desc();
    }
});

function initGrid(){
}

function mykadclosemodal(){
    var param={
        action: 'get_mykad_local',
        rng: $('#rng').val()
    };

    $.get( "./get_mykad_local?"+$.param(param), function( data ) {

    },'json').done(function(data) {
        if(data.exists==true){
            if(data.pm_exists==true){
                var form = '#frm_patient_info';
                $("#btn_register_patient").data("oper_mykad","edit");
                $("#btn_register_patient").data("oper","edit");
                $("#btn_register_patient").data('idno',data.data.idno);
                $("#pat_mrn").val(data.data.MRN);
                $("#txt_pat_idno").val(data.data.idno);
                
                $("img#photobase64").attr('src',data.data.PatientImage);
                $.each(data.data, function( index, value ) {
                    var input=$(form+" [name='"+index+"']");
                    
                    if(input.val() != '' || input.val() != undefined){
                        if(input.is("[type=radio]")){
                            $(form+" [name='"+index+"'][value='"+value+"']").prop('checked', true);
                        }else{
                            input.val(value);
                        }
                    }
                });
                desc_show.write_desc();
                $('#txt_pat_newic').blur();

                if($('#first_visit_date').val() != ''){
                    $('#first_visit_date').val(moment($('#first_visit_date').val()).format('DD/MM/YYYY'));
                }

                if($('#last_visit_date').val() != ''){
                    $('#last_visit_date').val(moment($('#last_visit_date').val()).format('DD/MM/YYYY'));
                }

                delay(function(){
                    $("#patientBox").click();
                    $('.search-field').val(data.data.MRN);
                    $('#btn_register_episode').data('mrn',data.data.MRN);
                    $('#Scol').val('MRN');
                    $("#grid-command-buttons").bootgrid('reload');
                }, 300 );

            }else{
                var form = '#frm_patient_info';
                $("#btn_register_patient").data("oper_mykad","add");
                $("#btn_register_patient").data("oper","add");
                
                $("img#photobase64").attr('src',data.data.PatientImage);
                $.each(data.data, function( index, value ) {
                    var input=$(form+" [name='"+index+"']");
                    
                    if(input.val() != '' || input.val() != undefined){
                        if(input.is("[type=radio]")){
                            $(form+" [name='"+index+"'][value='"+value+"']").prop('checked', true);
                        }else{
                            input.val(value);
                        }
                    }
                });
                desc_show.write_desc();
                $('#txt_pat_newic').blur();

                if($('#first_visit_date').val() != ''){
                    $('#first_visit_date').val(moment($('#first_visit_date').val()).format('DD/MM/YYYY'));
                }

                if($('#last_visit_date').val() != ''){
                    $('#last_visit_date').val(moment($('#last_visit_date').val()).format('DD/MM/YYYY'));
                }

                delay(function(){
                    $("#patientBox").click();
                }, 300 );

            }
        }else{

        }

    }).fail(function(data){

    });
}

function randomString(length, chars) {
    var mask = '';
    if (chars.indexOf('a') > -1) mask += 'abcdefghijklmnopqrstuvwxyz';
    if (chars.indexOf('A') > -1) mask += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (chars.indexOf('#') > -1) mask += '0123456789';
    if (chars.indexOf('!') > -1) mask += '~`!@#$%^&*()_+-={}[]:";\'<>?,./|\\';
    var result = '';
    for (var i = length; i > 0; --i) result += mask[Math.round(Math.random() * (mask.length - 1))];
    return result;
}

function hide_all_panel(){
    $('div.panel-collapse:not(#tabBio,#tabAddr,#tabEpisode)').collapse('hide');
}

function stop_scroll_on(){
    $('div.paneldiv').on('mouseenter',function(){
        let parentdiv = $(this).parent('div.panel-collapse').attr('id');
        switch(parentdiv){
            case 'jqGrid_ordcom_panel': SmoothScrollTo('#'+parentdiv, 300,70);break;
            default : SmoothScrollTo('#'+parentdiv, 300);break;
        }

        $('body').addClass('stop-scrolling');
    });

    $('div.paneldiv').on('mouseleave',function(){
        $('body').removeClass('stop-scrolling')
    });
}

function getrow_bootgrid(
        bootgrid_last_rowid = $("#grid-command-buttons tr.justbc").data("row-id"),
        rows = $("#grid-command-buttons").bootgrid("getCurrentRows")
    ){

    if(mr_flag == 1){
        return mr_flag_lastrowdata;
    }

        var retval=[];
        rows.forEach(function(e,i,a){
            if(e.idno == bootgrid_last_rowid){
                retval = e;
            }
        });
        return retval;
}

function show_field(fld){
    return (fld==undefined || fld==null)?'':fld;
}

function icon_value(row){
    var lab = ``;
    var rad = ``;
    var rehab = ``;
    var ot = ``;
    var phar = ``;

    switch(row.bed2){
        case '1': lab = `<span class="st1"><i data-lucide="circle-check" width="18" height="18" color="green" stroke-width="1.25"></i><small>lab</small></span>`;break;
        case '2': lab = `<span class="st1"><i data-lucide="users-round" width="18" height="18" color="#6666ff" stroke-width="1.25"></i><small>lab</small></span>`;break;
        case '3': lab = `<span class="st1"><i data-lucide="megaphone" width="18" height="18" color="red" stroke-width="1.25"></i><small>lab</small></span>`;break;
        case '4': lab = `<span class="st1"><i data-lucide="hourglass" width="18" height="18" color="orange" stroke-width="1.25"></i><small>lab</small></span>`;break;
        default : lab = `<span class="st1"><i data-lucide="circle-minus" width="18" height="18" color="darkgrey" stroke-width="1.25"></i><small>lab</small></span>`;break;            
    }

    switch(row.bed3){
        case '1': rad = `<span class="st1"><i data-lucide="circle-check" width="18" height="18" color="green" stroke-width="1.25"></i><small>rad</small></span>`;break;
        case '2': rad = `<span class="st1"><i data-lucide="users-round" width="18" height="18" color="#6666ff" stroke-width="1.25"></i><small>rad</small></span>`;break;
        case '3': rad = `<span class="st1"><i data-lucide="megaphone" width="18" height="18" color="red" stroke-width="1.25"></i><small>rad</small></span>`;break;
        case '4': rad = `<span class="st1"><i data-lucide="hourglass" width="18" height="18" color="orange" stroke-width="1.25"></i><small>rad</small></span>`;break;
        default : rad = `<span class="st1"><i data-lucide="circle-minus" width="18" height="18" color="darkgrey" stroke-width="1.25"></i><small>rad</small></span>`;break;
    }

    switch(row.bed4){
        case '1': rehab = `<span class="st1"><i data-lucide="circle-check" width="18" height="18" color="green" stroke-width="1.25"></i><small>rehab</small></span>`;break;
        case '2': rehab = `<span class="st1"><i data-lucide="users-round" width="18" height="18" color="#6666ff" stroke-width="1.25"></i><small>rehab</small></span>`;break;
        case '3': rehab = `<span class="st1"><i data-lucide="megaphone" width="18" height="18" color="red" stroke-width="1.25"></i><small>rehab</small></span>`;break;
        case '4': rehab = `<span class="st1"><i data-lucide="hourglass" width="18" height="18" color="orange" stroke-width="1.25"></i><small>rehab</small></span>`;break;
        default : rehab = `<span class="st1"><i data-lucide="circle-minus" width="18" height="18" color="darkgrey" stroke-width="1.25"></i><small>rehab</small></span>`;break;
    }

    switch(row.bed5){
        case '1': ot = `<span class="st1"><i data-lucide="circle-check" width="18" height="18" color="green" stroke-width="1.25"></i><small>ot</small></span>`;break;
        case '2': ot = `<span class="st1"><i data-lucide="users-round" width="18" height="18" color="#6666ff" stroke-width="1.25"></i><small>ot</small></span>`;break;
        case '3': ot = `<span class="st1"><i data-lucide="megaphone" width="18" height="18" color="red" stroke-width="1.25"></i><small>ot</small></span>`;break;
        case '4': ot = `<span class="st1"><i data-lucide="hourglass" width="18" height="18" color="orange" stroke-width="1.25"></i><small>ot</small></span>`;break;
        default : ot = `<span class="st1"><i data-lucide="circle-minus" width="18" height="18" color="darkgrey" stroke-width="1.25"></i><small>ot</small></span>`;break;
    }

    switch(row.bed6){
        case '1': phar = `<span class="st1"><i data-lucide="circle-check" width="18" height="18" color="green" stroke-width="1.25"></i><small>phar</small></span>`;break;
        case '2': phar = `<span class="st1"><i data-lucide="users-round" width="18" height="18" color="#6666ff" stroke-width="1.25"></i><small>phar</small></span>`;break;
        case '3': phar = `<span class="st1"><i data-lucide="megaphone" width="18" height="18" color="red" stroke-width="1.25"></i><small>phar</small></span>`;break;
        case '4': phar = `<span class="st1"><i data-lucide="hourglass" width="18" height="18" color="orange" stroke-width="1.25"></i><small>phar</small></span>`;break;
        default : phar = `<span class="st1"><i data-lucide="circle-minus" width="18" height="18" color="darkgrey" stroke-width="1.25"></i><small>phar</small></span>`;break;
    }

    if($("#epistycode").val() == 'IP'){
        return `<div class='dv1'>`+lab+rad+rehab+phar+ot+`</div>`;
    }else{
        return `<div class='dv1'>`+lab+rad+rehab+phar+`</div>`;
    }
}