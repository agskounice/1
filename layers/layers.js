var wms_layers = [];

var lyr_ORTOFOTO_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO/MapServer/WMSServer",
                              attributions: ' ',
                              params: {
                                "LAYERS": "0",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'ORTOFOTO',
                            popuplayertitle: 'ORTOFOTO',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_ORTOFOTO_0, 0]);
var format_VIS_1 = new ol.format.GeoJSON();
var features_VIS_1 = format_VIS_1.readFeatures(json_VIS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VIS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VIS_1.addFeatures(features_VIS_1);
var lyr_VIS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VIS_1, 
                style: style_VIS_1,
                popuplayertitle: 'VIS',
                interactive: true,
    title: 'VIS<br />\
    <img src="styles/legend/VIS_1_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/VIS_1_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/VIS_1_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/VIS_1_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/VIS_1_4.png" /> 107,3 - 126,6<br />' });
var format_VEM_2 = new ol.format.GeoJSON();
var features_VEM_2 = format_VEM_2.readFeatures(json_VEM_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VEM_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VEM_2.addFeatures(features_VEM_2);
var lyr_VEM_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VEM_2, 
                style: style_VEM_2,
                popuplayertitle: 'VEM',
                interactive: true,
    title: 'VEM<br />\
    <img src="styles/legend/VEM_2_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/VEM_2_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/VEM_2_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/VEM_2_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/VEM_2_4.png" /> 107,3 - 126,6<br />' });
var format_UN_3 = new ol.format.GeoJSON();
var features_UN_3 = format_UN_3.readFeatures(json_UN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UN_3.addFeatures(features_UN_3);
var lyr_UN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UN_3, 
                style: style_UN_3,
                popuplayertitle: 'UN',
                interactive: true,
    title: 'UN<br />\
    <img src="styles/legend/UN_3_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/UN_3_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/UN_3_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/UN_3_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/UN_3_4.png" /> 107,3 - 126,6<br />' });
var format_RYB_4 = new ol.format.GeoJSON();
var features_RYB_4 = format_RYB_4.readFeatures(json_RYB_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RYB_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RYB_4.addFeatures(features_RYB_4);
var lyr_RYB_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RYB_4, 
                style: style_RYB_4,
                popuplayertitle: 'RYB',
                interactive: true,
    title: 'RYB<br />\
    <img src="styles/legend/RYB_4_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/RYB_4_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/RYB_4_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/RYB_4_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/RYB_4_4.png" /> 107,3 - 126,6<br />' });
var format_KYJ_5 = new ol.format.GeoJSON();
var features_KYJ_5 = format_KYJ_5.readFeatures(json_KYJ_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KYJ_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KYJ_5.addFeatures(features_KYJ_5);
var lyr_KYJ_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KYJ_5, 
                style: style_KYJ_5,
                popuplayertitle: 'KYJ',
                interactive: true,
    title: 'KYJ<br />\
    <img src="styles/legend/KYJ_5_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/KYJ_5_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/KYJ_5_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/KYJ_5_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/KYJ_5_4.png" /> 107,3 - 126,6<br />' });
var format_KUCH_6 = new ol.format.GeoJSON();
var features_KUCH_6 = format_KUCH_6.readFeatures(json_KUCH_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KUCH_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KUCH_6.addFeatures(features_KUCH_6);
var lyr_KUCH_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KUCH_6, 
                style: style_KUCH_6,
                popuplayertitle: 'KUCH',
                interactive: true,
    title: 'KUCH<br />\
    <img src="styles/legend/KUCH_6_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/KUCH_6_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/KUCH_6_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/KUCH_6_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/KUCH_6_4.png" /> 107,3 - 126,6<br />' });
var format_HOS_7 = new ol.format.GeoJSON();
var features_HOS_7 = format_HOS_7.readFeatures(json_HOS_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HOS_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HOS_7.addFeatures(features_HOS_7);
var lyr_HOS_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HOS_7, 
                style: style_HOS_7,
                popuplayertitle: 'HOS',
                interactive: true,
    title: 'HOS<br />\
    <img src="styles/legend/HOS_7_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/HOS_7_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/HOS_7_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/HOS_7_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/HOS_7_4.png" /> 107,3 - 126,6<br />' });
var format_HK_8 = new ol.format.GeoJSON();
var features_HK_8 = format_HK_8.readFeatures(json_HK_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HK_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HK_8.addFeatures(features_HK_8);
var lyr_HK_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HK_8, 
                style: style_HK_8,
                popuplayertitle: 'HK',
                interactive: true,
    title: 'HK<br />\
    <img src="styles/legend/HK_8_0.png" /> 70,1 - 80<br />\
    <img src="styles/legend/HK_8_1.png" /> 80 - 88,6<br />\
    <img src="styles/legend/HK_8_2.png" /> 88,6 - 97,1<br />\
    <img src="styles/legend/HK_8_3.png" /> 97,1 - 107,3<br />\
    <img src="styles/legend/HK_8_4.png" /> 107,3 - 126,6<br />' });

lyr_ORTOFOTO_0.setVisible(true);lyr_VIS_1.setVisible(true);lyr_VEM_2.setVisible(true);lyr_UN_3.setVisible(true);lyr_RYB_4.setVisible(true);lyr_KYJ_5.setVisible(true);lyr_KUCH_6.setVisible(true);lyr_HOS_7.setVisible(true);lyr_HK_8.setVisible(true);
var layersList = [lyr_ORTOFOTO_0,lyr_VIS_1,lyr_VEM_2,lyr_UN_3,lyr_RYB_4,lyr_KYJ_5,lyr_KUCH_6,lyr_HOS_7,lyr_HK_8];
lyr_VIS_1.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_VEM_2.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_UN_3.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_RYB_4.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_KYJ_5.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_KUCH_6.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_HOS_7.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_HK_8.set('fieldAliases', {'RX': 'RX', 'layer': 'layer', 'path': 'path', });
lyr_VIS_1.set('fieldImages', {'RX': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_VEM_2.set('fieldImages', {'RX': '', 'layer': '', 'path': '', });
lyr_UN_3.set('fieldImages', {'RX': '', 'layer': '', 'path': '', });
lyr_RYB_4.set('fieldImages', {'RX': '', 'layer': '', 'path': '', });
lyr_KYJ_5.set('fieldImages', {'RX': '', 'layer': '', 'path': '', });
lyr_KUCH_6.set('fieldImages', {'RX': '', 'layer': '', 'path': '', });
lyr_HOS_7.set('fieldImages', {'RX': '', 'layer': '', 'path': '', });
lyr_HK_8.set('fieldImages', {'RX': '', 'layer': '', 'path': '', });
lyr_VIS_1.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'hidden field', });
lyr_VEM_2.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'hidden field', });
lyr_UN_3.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'hidden field', });
lyr_RYB_4.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'hidden field', });
lyr_KYJ_5.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'hidden field', });
lyr_KUCH_6.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'hidden field', });
lyr_HOS_7.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'hidden field', });
lyr_HK_8.set('fieldLabels', {'RX': 'inline label - always visible', 'layer': 'inline label - always visible', 'path': 'header label - visible with data', });
lyr_HK_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});