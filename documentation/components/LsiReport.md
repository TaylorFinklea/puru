# LsiReport

Renders a card to show the LSI value and whether or not it's balanced. `Vuex Store - pool/lsiContants`

## Props

<!-- @vuese:LsiReport:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|value|The LSI value|`Number`|`true`|-|

<!-- @vuese:LsiReport:props:end -->


## Computed

<!-- @vuese:LsiReport:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|lsi|`Object`|Combines the LSI value passed in, with the LSI contants from Vuex store and returns it as an object|No|
|status|`String`|Depending on the value, it will return either corrosive, balanced or scale forming|No|
|gradient|`String`|Returns the color for the LSI background. The first value up to 'green darken-1' is for various corosive levels Green darken-1 is perfectly balanced 'green darken-1' to the last is for various levels of balanced then scale forming. Bascially, deep orange is most corosive, and deep purple is most scale forming.|No|

<!-- @vuese:LsiReport:computed:end -->


## Data

<!-- @vuese:LsiReport:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|gradients|`Array`|Colors used for the background behind the LSI value.|[deep-orange darken-1,orange darken-1,amber darken-1,yellow darken-1,lime darken-1,light-green darken-1,green darken-1,teal darken-1,cyan darken-1,light-blue darken-1,blue darken-1,indigo darken-1,deep-purple darken-1]|

<!-- @vuese:LsiReport:data:end -->


