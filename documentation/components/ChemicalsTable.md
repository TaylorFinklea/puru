# ChemicalsTable

Renders a table of ChemicalRows. It passes a list of recorded chemicals to ChemicalRow and doesn't display any chemicals that weren't recorded. `Vuex Store - none`

## Props

<!-- @vuese:ChemicalsTable:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|chemicals|All chemicals from a reading, with their values and contants|`Object`|`true`|-|
|readonly|Whether or not it should be read only, so the slider can't change the value|`Boolean`|`true`|-|

<!-- @vuese:ChemicalsTable:props:end -->


## Computed

<!-- @vuese:ChemicalsTable:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|recordedChemicals|`Object`|Returns only the chemicals that were marked as recorded.|No|

<!-- @vuese:ChemicalsTable:computed:end -->


