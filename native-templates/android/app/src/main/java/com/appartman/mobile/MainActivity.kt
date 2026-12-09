package com.appartman.mobile

import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: android.os.Bundle?) {
        registerPlugin(AppartmanNativePlugin::class.java)
        super.onCreate(savedInstanceState)
    }
}
