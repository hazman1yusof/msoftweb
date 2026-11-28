<!DOCTYPE html>
<html>
    <head>
        <title>IN PATIENT REGISTRATION FORM</title>
    </head>
    
    <!-- <script src="https://unpkg.com/@jsreport/browser-client/dist/jsreport.umd.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    <script src="mydata.js"></script> -->
    <script src="https://cdn.jsdelivr.net/npm/jquery@3.6.4/dist/jquery.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/pdfmake.min.js" integrity="sha512-a9NgEEK7tsCvABL7KqtUTQjl69z7091EVPpw5KxPlZ93T141ffe1woLtbXTX+r2/8TtTvRX/v4zTL2UlMUPgwg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/vfs_fonts.min.js" integrity="sha512-P0bOMePRS378NwmPDVPU455C/TuxDS+8QwJozdc7PGgN8kLqR4ems0U/3DeJkmiE31749vYWHvBOtR+37qDCZQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    
    </object>
    
    <script>
        var name = `{!!$ini_array['name']!!}`;
        var mrn = `{!!$ini_array['mrn']!!}`;
        var dob = `{!!$ini_array['dob']!!}`;
        var doa = `{!!$ini_array['doa']!!}`;
        var newic = `{!!$ini_array['newic']!!}`;
        var age = `{!!$ini_array['age']!!}`;
        var sex = `{!!$ini_array['sex']!!}`;
        
        $(document).ready(function (){
            var docDefinition = {
                pageSize: {
                    width: 207,
                    height: 54
                },

                pageMargins: [8, 7, 8, 5],

                content: [
                    {
                        text: name,
                        bold: true,
                        fontSize: 7.5,
                        margin: [0, 0, 0, 7]
                    },

                    {
                        columns: [
                            {
                                width: '32%',
                                text: 'MRN: ' + mrn
                            },
                            {
                                width: '34%',
                                text: 'DOB: ' + dob
                            },
                            {
                                width: '34%',
                                text: 'DOA: ' + doa
                            }
                        ],
                        bold: true,
                        fontSize: 7.5,
                        margin: [0, 0, 0, 7],
                        columnGap: 0
                    },

                    {
                        columns: [
                            {
                                width: '36%',
                                text: 'IC: ' + newic
                            },
                            {
                                width: '34%',
                                text: 'AGE: ' + age
                            },
                            {
                                width: '30%',
                                text: 'SEX: ' + sex
                            }
                        ],
                        bold: true,
                        fontSize: 7.5,
                        columnGap: 0
                    }
                ],

                defaultStyle: {
                    font: 'Roboto'
                }
            };

            pdfMake.createPdf(docDefinition).getDataUrl(function (dataURL){
                $('#pdfiframe').attr('src',dataURL);
            });
        });
        
    </script>
    
    <body style="margin: 0px;">
        <iframe id="pdfiframe" width="100%" height="100%" src="" frameborder="0" style="width: 99vw;height: 99vh;"></iframe>
    </body>
</html>