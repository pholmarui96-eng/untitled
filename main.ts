basic.forever(function () {
    if (CutebotPro.getGrayscaleSensorState(TrackbitStateType.Tracking_State_0)) {
        CutebotPro.singleHeadlights(CutebotProRGBLight.RGBL, 255, 255, 255)
    }
})
