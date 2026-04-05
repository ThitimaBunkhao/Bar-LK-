var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_3_1 = new ol.format.GeoJSON();
var features_3_1 = format_3_1.readFeatures(json_3_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3_1.addFeatures(features_3_1);
var lyr_3_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3_1, 
                style: style_3_1,
                popuplayertitle: 'ร้านเหล้าแถวหลังมอขอ3',
                interactive: true,
    title: 'ร้านเหล้าแถวหลังมอขอ3<br />\
    <img src="styles/legend/3_1_0.png" /> LM<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_3_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_3_1];
lyr_3_1.set('fieldAliases', {'No.': 'No.', 'Name': 'Name', 'Typ': 'Typ', 'Latitude': 'Latitude', 'Longtitude': 'Longtitude', });
lyr_3_1.set('fieldImages', {'No.': 'Range', 'Name': 'TextEdit', 'Typ': 'TextEdit', 'Latitude': 'TextEdit', 'Longtitude': 'TextEdit', });
lyr_3_1.set('fieldLabels', {'No.': 'no label', 'Name': 'no label', 'Typ': 'no label', 'Latitude': 'no label', 'Longtitude': 'no label', });
lyr_3_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});