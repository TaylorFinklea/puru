# AppBar

App Bar for Application. Displays site name and navigation. `Vuex Store - "user/currentUser`

## Methods

<!-- @vuese:AppBar:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|toggleTheme|When a user clicks the icon in the right nav drawer. Toggle the theme and set the local storage variable.|-|
|logout|When a user clicks the icon in the right nav drawer. Log out the user from parse and clear local storage.|-|

<!-- @vuese:AppBar:methods:end -->


## Computed

<!-- @vuese:AppBar:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|iconLogInOut|`String`|Change logout icon depending on whether or not the user is logged in|No|
|labelLogInOut|`String`|Change logout label depending on whether or not the user is logged in|No|
|showAdmin|-|Whether or not to show the admin link|No|

<!-- @vuese:AppBar:computed:end -->


## Data

<!-- @vuese:AppBar:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|links|`Array`|Links for nagivation|[]|
|rightDrawer|`Boolean`|Switch for whether drawer is visible or not|false|
|leftDrawer|`Boolean`|Switch for whether drawer is visible or not|false|
|rightGroup|`Number`|Used by v-list-item-group|1|
|leftGroup|`Number`|Used by v-list-item-group|1|

<!-- @vuese:AppBar:data:end -->


