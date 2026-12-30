set(ReactAndroid_FOUND TRUE)
set(REACT_PREFAB_DIR "${CMAKE_CURRENT_LIST_DIR}/../..")

if(NOT TARGET ReactAndroid::jsi)
    add_library(ReactAndroid::jsi SHARED IMPORTED)
    set_target_properties(ReactAndroid::jsi PROPERTIES
        IMPORTED_LOCATION "${REACT_PREFAB_DIR}/modules/jsi/libs/android.${ANDROID_ABI}/libjsi.so"
        INTERFACE_INCLUDE_DIRECTORIES "${REACT_PREFAB_DIR}/modules/jsi/include"
    )
endif()

if(NOT TARGET ReactAndroid::reactnative)
    add_library(ReactAndroid::reactnative SHARED IMPORTED)
    set_target_properties(ReactAndroid::reactnative PROPERTIES
        IMPORTED_LOCATION "${REACT_PREFAB_DIR}/modules/reactnative/libs/android.${ANDROID_ABI}/libreactnative.so"
        INTERFACE_INCLUDE_DIRECTORIES "${REACT_PREFAB_DIR}/modules/reactnative/include"
        INTERFACE_LINK_LIBRARIES "ReactAndroid::jsi;fbjni::fbjni"
    )
endif()
