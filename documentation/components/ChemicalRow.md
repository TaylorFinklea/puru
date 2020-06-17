# ChemicalRow

Renders a card to show the abbreviation of the chemical, followed by it's value on a silder. If the value is within the target range, the marker is the chemical's color. Otherwise, the marker will be red. `Vuex Store - none`

## Props

<!-- @vuese:ChemicalRow:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|chemical|A single chemical from a reading|`Object`|`true`|-|
|readonly|Whether or not it should be read only, so the slider can't change the value|`Boolean`|`true`|-|

<!-- @vuese:ChemicalRow:props:end -->


## Methods

<!-- @vuese:ChemicalRow:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|chemicalInRange|Used to determine whether or not the chemical value is within the recommended range|Value (`String`) - the chemical's value Range (`Array`) - the recommended range of the chemical. [0] is low, [1] is high|

<!-- @vuese:ChemicalRow:methods:end -->


