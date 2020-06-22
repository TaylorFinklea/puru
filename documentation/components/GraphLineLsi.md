# GraphLineLsi

Line Graph for displaying Lsi. Takes in the lsi object and uses it's values to display the graph. `Vuex Store - none`

## Props

<!-- @vuese:GraphLineLsi:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|lsi|Lsi object from a reading|`Object`|`true`|-|

<!-- @vuese:GraphLineLsi:props:end -->


## Computed

<!-- @vuese:GraphLineLsi:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|theme|`String`|Used to set the Apex Charts theme to either dark or light. Gets its value from Vuetify|No|
|lsiSeries|`Object`|Used by Apex Charts to display the series. Returns an object with the series data. Vuex Store - none|No|
|lsiOptions|`Object`|Options used by Apex Charts. Returns object with settings for chart.|No|

<!-- @vuese:GraphLineLsi:computed:end -->


