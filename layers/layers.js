ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([487321.945205, 6773416.996628, 522750.687322, 6800611.967337]);
var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_RotterdamAdministrativeBoundary_1 = new ol.format.GeoJSON();
var features_RotterdamAdministrativeBoundary_1 = format_RotterdamAdministrativeBoundary_1.readFeatures(json_RotterdamAdministrativeBoundary_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RotterdamAdministrativeBoundary_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RotterdamAdministrativeBoundary_1.addFeatures(features_RotterdamAdministrativeBoundary_1);
var lyr_RotterdamAdministrativeBoundary_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RotterdamAdministrativeBoundary_1, 
                style: style_RotterdamAdministrativeBoundary_1,
                popuplayertitle: 'Rotterdam Administrative Boundary',
                interactive: true,
                title: '<img src="styles/legend/RotterdamAdministrativeBoundary_1.png" /> Rotterdam Administrative Boundary'
            });
var format_Kindergarten_2 = new ol.format.GeoJSON();
var features_Kindergarten_2 = format_Kindergarten_2.readFeatures(json_Kindergarten_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kindergarten_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kindergarten_2.addFeatures(features_Kindergarten_2);
var lyr_Kindergarten_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kindergarten_2, 
                style: style_Kindergarten_2,
                popuplayertitle: 'Kindergarten',
                interactive: false,
                title: '<img src="styles/legend/Kindergarten_2.png" /> Kindergarten'
            });
var format_Playground_3 = new ol.format.GeoJSON();
var features_Playground_3 = format_Playground_3.readFeatures(json_Playground_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Playground_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Playground_3.addFeatures(features_Playground_3);
var lyr_Playground_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Playground_3, 
                style: style_Playground_3,
                popuplayertitle: 'Playground',
                interactive: false,
                title: '<img src="styles/legend/Playground_3.png" /> Playground'
            });
var format_DistancefromPlaygroundtoKindergarten_4 = new ol.format.GeoJSON();
var features_DistancefromPlaygroundtoKindergarten_4 = format_DistancefromPlaygroundtoKindergarten_4.readFeatures(json_DistancefromPlaygroundtoKindergarten_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DistancefromPlaygroundtoKindergarten_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DistancefromPlaygroundtoKindergarten_4.addFeatures(features_DistancefromPlaygroundtoKindergarten_4);
var lyr_DistancefromPlaygroundtoKindergarten_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DistancefromPlaygroundtoKindergarten_4, 
                style: style_DistancefromPlaygroundtoKindergarten_4,
                popuplayertitle: 'Distance from Playground to Kindergarten',
                interactive: false,
                title: '<img src="styles/legend/DistancefromPlaygroundtoKindergarten_4.png" /> Distance from Playground to Kindergarten'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_RotterdamAdministrativeBoundary_1.setVisible(true);lyr_Kindergarten_2.setVisible(true);lyr_Playground_3.setVisible(true);lyr_DistancefromPlaygroundtoKindergarten_4.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_RotterdamAdministrativeBoundary_1,lyr_Kindergarten_2,lyr_Playground_3,lyr_DistancefromPlaygroundtoKindergarten_4];
lyr_RotterdamAdministrativeBoundary_1.set('fieldAliases', {'identifica': 'identifica', 'naam': 'naam', 'code': 'code', 'ligtInProv': 'ligtInProv', 'ligtInPr_1': 'ligtInPr_1', 'fuuid': 'fuuid', });
lyr_Kindergarten_2.set('fieldAliases', {'fid': 'fid', 'lrk_id': 'lrk_id', 'type_oko': 'type_oko', 'opc': 'opc', 'actuele_na': 'actuele_na', 'aantal_kin': 'aantal_kin', 've': 've', 'status': 'status', 'inschrijfd': 'inschrijfd', 'opvangloca': 'opvangloca', 'opvanglo_1': 'opvanglo_1', 'opvanglo_2': 'opvanglo_2', 'opvanglo_3': 'opvanglo_3', 'bag_id': 'bag_id', 'naam_houde': 'naam_houde', 'kvk_nummer': 'kvk_nummer', 'vestigings': 'vestigings', 'rechtsvorm': 'rechtsvorm', 'start_gesc': 'start_gesc', 'einde_gesc': 'einde_gesc', 'houder_adr': 'houder_adr', 'houder_pos': 'houder_pos', 'houder_woo': 'houder_woo', 'houder_bui': 'houder_bui', 'correspond': 'correspond', 'correspo_1': 'correspo_1', 'correspo_2': 'correspo_2', 'correspo_3': 'correspo_3', 'contact_pe': 'contact_pe', 'contact_te': 'contact_te', 'contact_em': 'contact_em', 'contact_we': 'contact_we', 'cbs_code': 'cbs_code', 'verantwoor': 'verantwoor', 'gastouderb': 'gastouderb', 'gastoude_1': 'gastoude_1', 'gastoude_2': 'gastoude_2', 'gastoude_3': 'gastoude_3', 'gastoude_4': 'gastoude_4', 'gastoude_5': 'gastoude_5', 'gastoude_6': 'gastoude_6', 'gastoude_7': 'gastoude_7', 'gastoude_8': 'gastoude_8', 'gastoude_9': 'gastoude_9', 'lrk_url': 'lrk_url', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Playground_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'FID_Pet_wa': 'FID_Pet_wa', 'FID_Alle_V': 'FID_Alle_V', 'id': 'id', 'Area': 'Area', 'MERGE_SRC': 'MERGE_SRC', 'NEAR_FID': 'NEAR_FID', 'NEAR_DIST': 'NEAR_DIST', 'NEAR_X': 'NEAR_X', 'NEAR_Y': 'NEAR_Y', 'ORIG_FID': 'ORIG_FID', 'Shape_Leng': 'Shape_Leng', 'Koel_janee': 'Koel_janee', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_DistancefromPlaygroundtoKindergarten_4.set('fieldAliases', {'fid': 'fid', 'cat': 'cat', 'tcat': 'tcat', 'dist': 'dist', });
lyr_RotterdamAdministrativeBoundary_1.set('fieldImages', {'identifica': 'TextEdit', 'naam': 'TextEdit', 'code': 'TextEdit', 'ligtInProv': 'TextEdit', 'ligtInPr_1': 'TextEdit', 'fuuid': 'TextEdit', });
lyr_Kindergarten_2.set('fieldImages', {'fid': 'TextEdit', 'lrk_id': 'TextEdit', 'type_oko': 'TextEdit', 'opc': 'TextEdit', 'actuele_na': 'TextEdit', 'aantal_kin': 'TextEdit', 've': 'TextEdit', 'status': 'TextEdit', 'inschrijfd': 'TextEdit', 'opvangloca': 'TextEdit', 'opvanglo_1': 'TextEdit', 'opvanglo_2': 'TextEdit', 'opvanglo_3': 'TextEdit', 'bag_id': 'TextEdit', 'naam_houde': 'TextEdit', 'kvk_nummer': 'TextEdit', 'vestigings': 'TextEdit', 'rechtsvorm': 'TextEdit', 'start_gesc': 'TextEdit', 'einde_gesc': 'TextEdit', 'houder_adr': 'TextEdit', 'houder_pos': 'TextEdit', 'houder_woo': 'TextEdit', 'houder_bui': 'TextEdit', 'correspond': 'TextEdit', 'correspo_1': 'TextEdit', 'correspo_2': 'TextEdit', 'correspo_3': 'TextEdit', 'contact_pe': 'TextEdit', 'contact_te': 'TextEdit', 'contact_em': 'TextEdit', 'contact_we': 'TextEdit', 'cbs_code': 'TextEdit', 'verantwoor': 'TextEdit', 'gastouderb': 'TextEdit', 'gastoude_1': 'TextEdit', 'gastoude_2': 'TextEdit', 'gastoude_3': 'TextEdit', 'gastoude_4': 'TextEdit', 'gastoude_5': 'TextEdit', 'gastoude_6': 'TextEdit', 'gastoude_7': 'TextEdit', 'gastoude_8': 'TextEdit', 'gastoude_9': 'TextEdit', 'lrk_url': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_na': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Playground_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'FID_Pet_wa': 'TextEdit', 'FID_Alle_V': 'TextEdit', 'id': 'TextEdit', 'Area': 'TextEdit', 'MERGE_SRC': 'TextEdit', 'NEAR_FID': 'TextEdit', 'NEAR_DIST': 'TextEdit', 'NEAR_X': 'TextEdit', 'NEAR_Y': 'TextEdit', 'ORIG_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Koel_janee': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_DistancefromPlaygroundtoKindergarten_4.set('fieldImages', {'fid': '', 'cat': '', 'tcat': '', 'dist': '', });
lyr_RotterdamAdministrativeBoundary_1.set('fieldLabels', {'identifica': 'hidden field', 'naam': 'hidden field', 'code': 'hidden field', 'ligtInProv': 'hidden field', 'ligtInPr_1': 'hidden field', 'fuuid': 'hidden field', });
lyr_Kindergarten_2.set('fieldLabels', {'fid': 'no label', 'lrk_id': 'no label', 'type_oko': 'no label', 'opc': 'no label', 'actuele_na': 'no label', 'aantal_kin': 'no label', 've': 'no label', 'status': 'no label', 'inschrijfd': 'no label', 'opvangloca': 'no label', 'opvanglo_1': 'no label', 'opvanglo_2': 'no label', 'opvanglo_3': 'no label', 'bag_id': 'no label', 'naam_houde': 'no label', 'kvk_nummer': 'no label', 'vestigings': 'no label', 'rechtsvorm': 'no label', 'start_gesc': 'no label', 'einde_gesc': 'no label', 'houder_adr': 'no label', 'houder_pos': 'no label', 'houder_woo': 'no label', 'houder_bui': 'no label', 'correspond': 'no label', 'correspo_1': 'no label', 'correspo_2': 'no label', 'correspo_3': 'no label', 'contact_pe': 'no label', 'contact_te': 'no label', 'contact_em': 'no label', 'contact_we': 'no label', 'cbs_code': 'no label', 'verantwoor': 'no label', 'gastouderb': 'no label', 'gastoude_1': 'no label', 'gastoude_2': 'no label', 'gastoude_3': 'no label', 'gastoude_4': 'no label', 'gastoude_5': 'no label', 'gastoude_6': 'no label', 'gastoude_7': 'no label', 'gastoude_8': 'no label', 'gastoude_9': 'no label', 'lrk_url': 'no label', 'result_num': 'no label', 'osm_id': 'no label', 'display_na': 'no label', 'category': 'no label', 'type': 'no label', 'latlong': 'no label', });
lyr_Playground_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'FID_Pet_wa': 'no label', 'FID_Alle_V': 'no label', 'id': 'no label', 'Area': 'no label', 'MERGE_SRC': 'no label', 'NEAR_FID': 'no label', 'NEAR_DIST': 'no label', 'NEAR_X': 'no label', 'NEAR_Y': 'no label', 'ORIG_FID': 'no label', 'Shape_Leng': 'no label', 'Koel_janee': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_DistancefromPlaygroundtoKindergarten_4.set('fieldLabels', {'fid': 'no label', 'cat': 'no label', 'tcat': 'no label', 'dist': 'no label', });
lyr_DistancefromPlaygroundtoKindergarten_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});