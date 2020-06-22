# PoolCreate

Create a new Pool. Upon submit, pool object is saved to the backend and assigned to the current user. `Vuex Store - None`

## Props

<!-- @vuese:PoolCreate:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|editMode|-|`Boolean`|`false`|-|

<!-- @vuese:PoolCreate:props:end -->


## Methods

<!-- @vuese:PoolCreate:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|resetValidation|Reset validation for Vuelidate|-|
|createPool|Create the pool on the backend, if there are no validation errors|-|
|savePool|Save the pool on the backend, if there are no validation errors|-|
|createFreshPoolObject|Returns a fresh pool object|-|

<!-- @vuese:PoolCreate:methods:end -->


## Computed

<!-- @vuese:PoolCreate:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|nameErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|gallonsErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|finishErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|

<!-- @vuese:PoolCreate:computed:end -->


## Data

<!-- @vuese:PoolCreate:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|pool|`Object`|Pool object for vmodel|-|
|finishes|`Array`|Options for pool finishes|[Plaster,Exposed_Aggregate,Polished_Aggregate,Tile,Quartz,Fiberglass,Plastic,other]|
|pumpFeatures|`Array`|Options for pump features|[variableSpeed,skimmer,vacuum,waterFeature]|
|chlorinatorFeatures|`Array`|Options for chlorinator features|[salt,tablet,inline,offline]|

<!-- @vuese:PoolCreate:data:end -->


