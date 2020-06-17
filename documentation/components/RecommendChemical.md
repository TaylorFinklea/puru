# RecommendChemical

Renders recommendations for the passed in chemical. `Vuex Store - None`

## Props

<!-- @vuese:RecommendChemical:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|reading|Reading for a single chemical|`Object`|`true`|-|
|pool|Standard pool object|`Object`|`true`|-|

<!-- @vuese:RecommendChemical:props:end -->


## Methods

<!-- @vuese:RecommendChemical:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|recommend|Large method that takes the chemical, and sets recommendations depending on the value. Uses data section to calculate recommendations|-|
|convertUnits|Converts the units to larger units if they exceed a certain threshold. Returns an array with the new amount and unit.|Amount `(Number)` - amount of treatment. Unit `(String)` - unit of measurement for the treatment.|

<!-- @vuese:RecommendChemical:methods:end -->


## Computed

<!-- @vuese:RecommendChemical:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|volumeBy500|-|Divide the pool volume by 500 for calculations|No|

<!-- @vuese:RecommendChemical:computed:end -->


## Data

<!-- @vuese:RecommendChemical:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|intro|`String`|optional intro, has different formatting from recommendation|-|
|recommendation|`Array`|This is the array where recommendations are sent, then displayed recursively to the user|-|
|notes|`Array`|This is for subnotes underneath the recommendation, text is smaller than for recommendation|-|
|chlorinePercentAvailable|`Array`|Options for chlorine percent level that the user can select Recommended amounts are recalculated depending on this value in chlorineIncreaseTable|[10,12,35,45,60,65,75,90,100]|
|chlorineSelectedPercent|`Number`|Model for the selected percentage, defaults to 12|12|
|chlorineIncreaseTable|`Object`|Table for increasing chlorine depending on the % of available chlorine `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|chlorineDecreaseTreatment|`Object`|Treatment for decreasing chlorine `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|phIncreaseTreatment|`Object`|Treatment for increasing pH `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|phDecreaseMuriaticAcid|`Object`|Treatment for decreasing pH with Muriatic Acid `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|phDecreaseDryAcid|`Object`|Treatment for decreasing pH with Dry Acid `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|cyanuricIncreaseTreatment|`Object`|Treatment for increasing Cyanuric Acid `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|alkalinityIncreaseTreatment|`Object`|Treatment for increasing Alkalinity `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|alkalinityDecreaseMuriaticAcid|`Object`|Treatment for decreasing Alkalinity with Muriatic Acid `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|alkalinityDecreaseDryAcid|`Object`|Treatment for decreasing Alkalinity with Dry Acid `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|calciumHardnessIncreaseTreatment|`Object`|Treatment for increasing Calcium Hardness `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|
|sodiumIncreaseTreatment|`Object`|Treatment for increasing Sodium `amountPer500` is the amount required per 500 gallons. `unit` is the unit of measurement|-|

<!-- @vuese:RecommendChemical:data:end -->


