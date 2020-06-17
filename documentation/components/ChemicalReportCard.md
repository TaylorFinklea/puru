# ChemicalReportCard

Card that renders a RecommendChemical for the Reading. `Vuex Store - none`

## Props

<!-- @vuese:ChemicalReportCard:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|reading|Reading Object for a single chemical. Passed to RecommendChemical|`Object`|`true`|-|
|pool|Standard Pool object. Passed to RecommendChemical|`Object`|`true`|-|

<!-- @vuese:ChemicalReportCard:props:end -->


## Methods

<!-- @vuese:ChemicalReportCard:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|chemicalInRange|Used to determine whether or not the chemical value is within the recommended range|Value (`String`) - the chemical's value Range (`Array`) - the recommended range of the chemical. [0] is low, [1] is high|
|chemicalLowOrHigh|Used to determine whether or not the chemical value is low or high.|Value- the chemical's value Range- the recommended range of the chemical. [0] is low, [1] is high|

<!-- @vuese:ChemicalReportCard:methods:end -->


