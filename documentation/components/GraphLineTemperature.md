# GraphLineTemperature

Line Graph for displaying Temperature. Takes in the temperature and uses it's values to display the graph. `Vuex Store - none`

## Props

<!-- @vuese:GraphLineTemperature:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|temperature|Temperature from a reading|`Object`|`true`|-|

<!-- @vuese:GraphLineTemperature:props:end -->


## Computed

<!-- @vuese:GraphLineTemperature:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|theme|`String`|Used to set the Apex Charts theme to either dark or light. Gets its value from Vuetify|No|
|temperatureSeries|`Object`|Used by Apex Charts to display the series. Returns an object with the series data.|No|
|temperatureOptions|`Object`|Options used by Apex Charts. Returns object with settings for chart.|No|

<!-- @vuese:GraphLineTemperature:computed:end -->


