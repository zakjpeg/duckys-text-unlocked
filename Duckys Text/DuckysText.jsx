
function QEgetSelection() {


    var QEsequence = qe.project.getActiveSequence();
    var sequence = app.project.activeSequence;
    var sel = sequence.getSelection();
    var QEsel = [];

    var loopIter = new Array(sequence.videoTracks.length);
    for (var i = 0; i < loopIter.length; i++)
    {
        loopIter[i] = 0;
    }

    for (var i = 0; i < sel.length; i++)
    {
        if (sel[i].mediaType == "Audio")
        {
            continue;
        }
        
        var clipTicks = sel[i].start.ticks;
        var clipName = sel[i].name;
        
        var trackIdx = sel[i].parentTrackIndex;

        var QEtrack = QEsequence.getVideoTrackAt(trackIdx);
        for (loopIter[trackIdx]; loopIter[trackIdx] < QEtrack.numItems; loopIter[trackIdx]++)
        {
            var QEitem = QEtrack.getItemAt(loopIter[trackIdx]);
            
            if (QEitem.type == "Empty")
            {
                continue;
            }

            var QEticks = QEitem.start.ticks;
            var QEname = QEitem.name;
            
            if (QEticks == clipTicks &&
                QEname == clipName)
            {
                QEsel.push(QEitem);
                
                break;
            }
        }
        
    }


    return QEsel;

}



function textColor(x, y, z) {
    const SHADOW_NAME = qe.project.getVideoEffectByName("Drop Shadow");
    const TINT_NAME = qe.project.getVideoEffectByName("Tint");

    var QEclips = QEgetSelection();
    var PPclips = app.project.activeSequence.getSelection();
    var QEgraphics = [];
    var PPgraphics = [];

    for (var i = 0; i < QEclips.length; i++)
    {
        if (QEclips[i].name == "Graphic")
        {
            QEgraphics.push(QEclips[i]);
        }
    }

    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }

    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasShadow = false;
        var shadowOpacity = 35
        var shadowIdx = -1;

        var hasTint = false;

        var hasProcAmp = false;

        var hasTransform = false;
        var transformIdx = -1;


        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                hasShadow = true;
                shadowIdx = j;
            }
            else if (PPgraphics[i].components[j].displayName == "Tint")
            {
                hasTint = true;
            }
            else if (PPgraphics[i].components[j].displayName == "ProcAmp")
            {
                hasProcAmp = true;

                var procAmpEffect = PPgraphics[i].components[j];
                procAmpEffect.properties[3].setValue(100);
                procAmpEffect.properties[2].setTimeVarying(false);
                procAmpEffect.properties[2].setValue(0, true);

            }
            else if (PPgraphics[i].components[j].displayName == "Transform")
            {
                hasTransform = true;
                transformIdx = j;
            }
        }

        if (!hasShadow)
        {
            QEgraphics[i].addVideoEffect(SHADOW_NAME);
        }
        if (!hasTint)
        {
            QEgraphics[i].addVideoEffect(TINT_NAME);
        }
        if ((hasTransform && hasShadow) &&
            (transformIdx < shadowIdx))
        {
            shadowOpacity = 0;
        }


        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                var shadowEffect = PPgraphics[i].components[j];
                shadowEffect.properties[1].setValue(shadowOpacity, true);        
                shadowEffect.properties[2].setValue(0, true);           
                shadowEffect.properties[3].setValue(0, true);         
                shadowEffect.properties[4].setValue(117.6, true);  
                shadowEffect.properties[0].setColorValue(1, 255, 255, 255, true);
            }
            if (PPgraphics[i].components[j].displayName == "Tint")
            {
                var tintEffect = PPgraphics[i].components[j];
                tintEffect.properties[1].setColorValue(1, x, y, z, true);
            }
        }
    }
}


function textRainbow() {
    const SHADOW_NAME = qe.project.getVideoEffectByName("Drop Shadow");
    const TINT_NAME = qe.project.getVideoEffectByName("Tint");
    const PROCAMP_NAME = qe.project.getVideoEffectByName("ProcAmp");

    var QEclips = QEgetSelection();
    var PPclips = app.project.activeSequence.getSelection();
    var QEgraphics = [];
    var PPgraphics = [];

    for (var i = 0; i < QEclips.length; i++)
    {
        if (QEclips[i].name == "Graphic")
        {
            QEgraphics.push(QEclips[i]);
        }
    }

    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }

    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasShadow = false;
        var hasTint = false;
        var hasProcAmp = false;

        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                hasShadow = true;
            }
            else if (PPgraphics[i].components[j].displayName == "Tint")
            {
                hasTint = true;
            }
            else if (PPgraphics[i].components[j].displayName == "ProcAmp")
            {
                hasProcAmp = true;
            }
        }

        if (!hasShadow)
        {
            QEgraphics[i].addVideoEffect(SHADOW_NAME);
        }
        if (!hasTint)
        {
            QEgraphics[i].addVideoEffect(TINT_NAME);
        }
        if (!hasProcAmp)
        {
            QEgraphics[i].addVideoEffect(PROCAMP_NAME);
        }

        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                var shadowEffect = PPgraphics[i].components[j];
                shadowEffect.properties[1].setValue(35, true);            
                shadowEffect.properties[2].setValue(0, true);             
                shadowEffect.properties[3].setValue(0, true);              
                shadowEffect.properties[4].setValue(117.6, true);         
                shadowEffect.properties[0].setColorValue(1, 255, 255, 255, true)
            }
            if (PPgraphics[i].components[j].displayName == "Tint")
            {
                var tintEffect = PPgraphics[i].components[j];
                tintEffect.properties[1].setColorValue(1, 255, 255, 0, true);
            }
            if (PPgraphics[i].components[j].displayName == "ProcAmp")
            {
                var procAmpEffect = PPgraphics[i].components[j];
                var hueProp = procAmpEffect.properties[2];
                procAmpEffect.properties[3].setValue(200);          

                hueProp.setTimeVarying(false)                              
                hueProp.setValue(0);

                hueProp.setTimeVarying(true);                      
                hueProp.addKey(PPgraphics[i].inPoint.seconds);
                hueProp.addKey(PPgraphics[i].inPoint.seconds + 10);
                hueProp.setValueAtKey(PPgraphics[i].inPoint.seconds, 260);
                hueProp.setValueAtKey(PPgraphics[i].inPoint.seconds + 10, 3000, true);
            }

        }

    }

}


function textBlur() {
    const DIRECTIONAL_BLUR_NAME = qe.project.getVideoEffectByName("Directional Blur");

    var QEclips = QEgetSelection();
    var PPclips = app.project.activeSequence.getSelection();
    var QEgraphics = [];
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < QEclips.length; i++)
    {
        if (QEclips[i].name == "Graphic")
        {
            QEgraphics.push(QEclips[i]);
        }
    }

    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }


    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasDirectionalBlur = false;

        // Add tint and drop shadow if this graphic doesn't have
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Directional Blur")
            {
                hasDirectionalBlur = true;
            }
        }

        if (!hasDirectionalBlur)
        {
            QEgraphics[i].addVideoEffect(DIRECTIONAL_BLUR_NAME);
        }

        // Adjust component parameters
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Directional Blur")
            {
                var directionalBlurEffect = PPgraphics[i].components[j];
                var lengthProp = directionalBlurEffect.properties[1];

                lengthProp.setTimeVarying(false);                        // Reset Length
                lengthProp.setValue(0);

                lengthProp.setTimeVarying(true);                         // Length
                lengthProp.addKey(PPgraphics[i].inPoint.seconds);
                lengthProp.addKey(PPgraphics[i].inPoint.seconds + 0.06);
                lengthProp.addKey(PPgraphics[i].outPoint.seconds);
                lengthProp.setValueAtKey(PPgraphics[i].inPoint.seconds, 14)
                lengthProp.setValueAtKey(PPgraphics[i].inPoint.seconds + 0.06, 0, true)
                lengthProp.setValueAtKey(PPgraphics[i].outPoint.seconds, 0.1, true)

            }
        // end loop through components
        }
    // end loop through graphics
    }
// end function
}

function textBounce() {
    const TRANSFORM_NAME = qe.project.getVideoEffectByName("Transform");

    var QEclips = QEgetSelection();
    var PPclips = app.project.activeSequence.getSelection();
    var QEgraphics = [];
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < QEclips.length; i++)
    {
        if (QEclips[i].name == "Graphic")
        {
            QEgraphics.push(QEclips[i]);
        }
    }

    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }


    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasTransform = false;
        var transformIdx = -1;

        var hasDropShadow = false;
        var updateDropShadow = false;
        var shadowIdx = -1;

        // Add tint and drop shadow if this graphic doesn't have
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Transform")
            {
                hasTransform = true;
                transformIdx = j;

            }
            else if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                hasDropShadow = true;
                shadowIdx = j;
            }
        }

        if (!hasTransform)
        {
            QEgraphics[i].addVideoEffect(TRANSFORM_NAME);
        }
        if (!hasTransform || (transformIdx < shadowIdx))
        {
            updateDropShadow = true;
        }

        // Adjust component parameters
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                var dropShadowEffect = PPgraphics[i].components[j];
                var dropShadowOpacity = dropShadowEffect.properties[1];
                dropShadowOpacity.setValue(0, true);
            }
            if (PPgraphics[i].components[j].displayName == "Transform")
            {
                var transformEffect = PPgraphics[i].components[j];

                var uniformScaleProp = transformEffect.properties[2];
                var scaleProp = transformEffect.properties[3];
                var shutterAngleProp = transformEffect.properties[10];

                uniformScaleProp.setValue(true);                        // Uniform Scale

                shutterAngleProp.setValue(360);                         // Shutter Angle

                scaleProp.setTimeVarying(false);                        // Reset Scale
                scaleProp.setValue(100);


                var inpt = PPgraphics[i].inPoint.seconds;
                var outpt = PPgraphics[i].outPoint.seconds;
                var midpt = (inpt + outpt) / 2;


                var dur = (outpt - inpt);
                var increment = dur / 24;

                scaleProp.setTimeVarying(true);                         // Scale


                var bezierValues = [20, 40, 67, 82, 91, 97, 102, 105, 107, 109, 110, 110, 110, 110, 109, 107, 105, 102, 98, 91, 82, 68, 41, 20, 10];


                var currTime = inpt;
                for (var k = 0; k < bezierValues.length; k++)
                {
                    scaleProp.addKey(currTime);
                    scaleProp.setValueAtKey(currTime, bezierValues[k], true);
                    currTime += increment;
                }

            }
        // end loop through components
        }
    // end loop through graphics
    }
// end function
}


function textZoom() {
    const TRANSFORM_NAME = qe.project.getVideoEffectByName("Transform");

    var QEclips = QEgetSelection();
    var PPclips = app.project.activeSequence.getSelection();
    var QEgraphics = [];
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < QEclips.length; i++)
    {
        if (QEclips[i].name == "Graphic")
        {
            QEgraphics.push(QEclips[i]);
        }
    }

    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }


    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasTransform = false;
        var transformIdx = -1;

        var hasDropShadow = false;
        var updateDropShadow = false;
        var shadowIdx = -1;

        // Add tint and drop shadow if this graphic doesn't have
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Transform")
            {
                hasTransform = true;
                transformIdx = j;

            }
            else if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                hasDropShadow = true;
                shadowIdx = j;
            }
        }

        if (!hasTransform)
        {
            QEgraphics[i].addVideoEffect(TRANSFORM_NAME);
        }
        if (!hasTransform || (transformIdx < shadowIdx))
        {
            updateDropShadow = true;
        }

        // Adjust component parameters
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                var dropShadowEffect = PPgraphics[i].components[j];
                var dropShadowOpacity = dropShadowEffect.properties[1];
                dropShadowOpacity.setValue(0, true);
            }
            if (PPgraphics[i].components[j].displayName == "Transform")
            {
                var transformEffect = PPgraphics[i].components[j];

                var uniformScaleProp = transformEffect.properties[2];
                var scaleProp = transformEffect.properties[3];
                var shutterAngleProp = transformEffect.properties[10];

                uniformScaleProp.setValue(true);                        // Uniform Scale

                scaleProp.setTimeVarying(false);                        // Reset Scale
                scaleProp.setValue(100);

                var inpt = PPgraphics[i].inPoint.seconds;
                var outpt = inpt + 0.76;
                var dur = (outpt - inpt);
                var increment = dur / 7;

                scaleProp.setTimeVarying(true);                         // Scale

                var bezierValues = [100, 114, 121, 126, 128, 129, 130];

                var currTime = inpt;
                for (var k = 0; k < bezierValues.length; k++)
                {
                    scaleProp.addKey(currTime);
                    scaleProp.setValueAtKey(currTime, bezierValues[k], true);
                    currTime += increment;
                }

                shutterAngleProp.setValue(360);                         // Shutter Angle


            }
        // end loop through components
        }
    // end loop through graphics
    }
// end function
}



function textBounce() {
    const TRANSFORM_NAME = qe.project.getVideoEffectByName("Transform");

    var QEclips = QEgetSelection();
    var PPclips = app.project.activeSequence.getSelection();
    var QEgraphics = [];
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < QEclips.length; i++)
    {
        if (QEclips[i].name == "Graphic")
        {
            QEgraphics.push(QEclips[i]);
        }
    }

    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }


    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasTransform = false;
        var transformIdx = -1;

        var hasDropShadow = false;
        var updateDropShadow = false;
        var shadowIdx = -1;

        // Add tint and drop shadow if this graphic doesn't have
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Transform")
            {
                hasTransform = true;
                transformIdx = j;

            }
            else if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                hasDropShadow = true;
                shadowIdx = j;
            }
        }

        if (!hasTransform)
        {
            QEgraphics[i].addVideoEffect(TRANSFORM_NAME);
        }
        if (!hasTransform || (transformIdx < shadowIdx))
        {
            updateDropShadow = true;
        }

        // Adjust component parameters
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                var dropShadowEffect = PPgraphics[i].components[j];
                var dropShadowOpacity = dropShadowEffect.properties[1];
                dropShadowOpacity.setValue(0, true);
            }
            if (PPgraphics[i].components[j].displayName == "Transform")
            {
                var transformEffect = PPgraphics[i].components[j];

                var uniformScaleProp = transformEffect.properties[2];
                var scaleProp = transformEffect.properties[3];
                var shutterAngleProp = transformEffect.properties[10];

                uniformScaleProp.setValue(true);                        // Uniform Scale

                shutterAngleProp.setValue(360);                         // Shutter Angle

                scaleProp.setTimeVarying(false);                        // Reset Scale
                scaleProp.setValue(100);


                var inpt = PPgraphics[i].inPoint.seconds;
                var outpt = PPgraphics[i].outPoint.seconds;
                var midpt = (inpt + outpt) / 2;


                var dur = (outpt - inpt);
                var increment = dur / 24;

                scaleProp.setTimeVarying(true);                         // Scale


                var bezierValues = [20, 40, 67, 82, 91, 97, 102, 105, 107, 109, 110, 110, 110, 110, 109, 107, 105, 102, 98, 91, 82, 68, 41, 20, 10];


                var currTime = inpt;
                for (var k = 0; k < bezierValues.length; k++)
                {
                    scaleProp.addKey(currTime);
                    scaleProp.setValueAtKey(currTime, bezierValues[k], true);
                    currTime += increment;
                }

            }
        // end loop through components
        }
    // end loop through graphics
    }
// end function
}





function textFade() {

    var PPclips = app.project.activeSequence.getSelection();
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }


    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasTint = false;

        // Add tint and drop shadow if this graphic doesn't have
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Tint")
            {
                hasTint = true;
            }
        }

        if (!hasTint)
        {
            alert("Apply a color to use \"Fade Effect\"");
        }

        // Adjust component parameters
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Tint")
            {
                var tintEffect = PPgraphics[i].components[j];
                var amountProperty = tintEffect.properties[2];

                amountProperty.setTimeVarying(false);                    // Reset Amount to Tint
                amountProperty.setValue(100);

                amountProperty.setTimeVarying(true);                     // Tint

                var inpt = PPgraphics[i].inPoint.seconds;
                var outpt = PPgraphics[i].outPoint.seconds;
                var midpt = (inpt + outpt) / 2;

                amountProperty.addKey(inpt);
                amountProperty.addKey(midpt);
                amountProperty.addKey(outpt);

                amountProperty.setValueAtKey(inpt, 100);
                amountProperty.setValueAtKey(midpt, 0);
                amountProperty.setValueAtKey(outpt, 100, true);

            }
        // end loop through components
        }
    // end loop through graphics
    }
// end function
}





function textBlink() {

    var PPclips = app.project.activeSequence.getSelection();
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }


    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {
        var hasTint = false;

        // Add tint and drop shadow if this graphic doesn't have
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Tint")
            {
                hasTint = true;
            }
        }

        if (!hasTint)
        {
            alert("Apply a color to use \"Blink Effect\"");
        }

        // Adjust component parameters
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Tint")
            {
                var tintEffect = PPgraphics[i].components[j];
                var amountProperty = tintEffect.properties[2];

                amountProperty.setTimeVarying(false);                    // Reset Amount to Tint
                amountProperty.setValue(100);

                amountProperty.setTimeVarying(true);                     // Tint

                var pt = PPgraphics[i].inPoint.seconds;
                var colorful = true;

                for (var i = 0; i < 8; i++)
                {
                    amountProperty.addKey(pt);
                    if (colorful)
                    {
                        amountProperty.setValueAtKey(pt, 100, true);
                    } else {
                        amountProperty.setValueAtKey(pt, 0, true);
                    }

                    pt = pt + 0.033;
                    colorful = !colorful;
                }

            }
        // end loop through components
        }
    // end loop through graphics
    }
// end function
}



// Function: textCancel
// Purpose: Removes visual effects from any of the text effects
// Input: None
// Output: None
//
function textCancel() {

    var PPclips = app.project.activeSequence.getSelection();
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }


    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {

        // Adjust component parameters
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Tint")
            {
                var tintEffect = PPgraphics[i].components[j];
                var amountProperty = tintEffect.properties[2];

                amountProperty.setTimeVarying(false);                    // Reset Amount to Tint
                amountProperty.setValue(100);

            }
            else if (PPgraphics[i].components[j].displayName == "Transform")
            {
                var transformEffect = PPgraphics[i].components[j];

                var uniformScaleProp = transformEffect.properties[2];
                var scaleProp = transformEffect.properties[3];
                var shutterAngleProp = transformEffect.properties[10];

                uniformScaleProp.setValue(true);                        // Uniform Scale

                shutterAngleProp.setValue(360);                         // Shutter Angle

                scaleProp.setTimeVarying(false);                        // Reset Scale
                scaleProp.setValue(100);
            }
            else if (PPgraphics[i].components[j].displayName == "Directional Blur")
            {
                var directionalBlurEffect = PPgraphics[i].components[j];
                var lengthProp = directionalBlurEffect.properties[1];

                lengthProp.setTimeVarying(false);                        // Reset Length
                lengthProp.setValue(0);
            }
        // end loop through components
        }
    // end loop through graphics
    }
// end function
}


function autoText() {

    // Effect names
    var TRANSFORM_NAME = qe.project.getVideoEffectByName("Transform");
    var SHADOW_NAME = qe.project.getVideoEffectByName("Drop Shadow");
    var TINT_NAME = qe.project.getVideoEffectByName("Tint");
    var DIRECTIONAL_BLUR_NAME = qe.project.getVideoEffectByName("Directional Blur");

    // Collect selected clips
    var QEclips = QEgetSelection();
    var PPclips = app.project.activeSequence.getSelection();
    var QEgraphics = [];
    var PPgraphics = [];

    // Qualify only graphic clips
    for (var i = 0; i < QEclips.length; i++)
    {
        if (QEclips[i].name == "Graphic")
        {
            QEgraphics.push(QEclips[i]);
        }
    }

    for (var i = 0; i < PPclips.length; i++)
    {
        if (PPclips[i].name == "Graphic")
        {
            PPgraphics.push(PPclips[i]);
        }
    }

    if (!confirm("Apply AutoText to " + PPgraphics.length + " selected graphics?\n(Est: " + (PPgraphics.length / 5) + "s)", true, "AutoText Confirmation")) {
        return
    }

    // Store color of previous graphic
    var prevColor = "red";

    // Loop through all graphics
    for (var i = 0; i < PPgraphics.length; i++)
    {
        // Determine random text settings
        var effectChance = 0.9 // No chance of effect

        // If graphics is longer than 0.75s, calculate chance of effect
        if ((PPgraphics[i].outPoint.seconds - PPgraphics[i].inPoint.seconds) > 0.75)
        {
            effectChance = Math.random();
        }

        // Identify existing effects
        var hasTransform = false;
        var hasDropShadow = false;
        var hasTint = false;
        var hasDirectionalBlur = false;

        // Loop through all components
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            if (PPgraphics[i].components[j].displayName == "Transform")
            {
                hasTransform = true;
            }
            else if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                hasDropShadow = true;
            }
            else if (PPgraphics[i].components[j].displayName == "Tint")
            {
                hasTint = true;
            }
            else if (PPgraphics[i].components[j].displayName == "Directional Blur")
            {
                hasDirectionalBlur = true;
            }
        }

        // Add any lacking effects
        if (!hasTransform) {
            QEgraphics[i].addVideoEffect(TRANSFORM_NAME);
        }
        if (!hasDropShadow) {
            QEgraphics[i].addVideoEffect(SHADOW_NAME);
        }
        if (!hasTint) {
            QEgraphics[i].addVideoEffect(TINT_NAME);
        }
        if (!hasDirectionalBlur) {
            QEgraphics[i].addVideoEffect(DIRECTIONAL_BLUR_NAME);
        }

        // Loop through all effects
        for (var j = 0; j < PPgraphics[i].components.length; j++)
        {
            // Default settings (applicable to all graphics)
            if (PPgraphics[i].components[j].displayName == "Drop Shadow")
            {
                var shadowEffect = PPgraphics[i].components[j];

                shadowEffect.properties[1].setValue(35);   // Opacity
                shadowEffect.properties[2].setValue(0);               // Direction
                shadowEffect.properties[3].setValue(0);               // Distance
                shadowEffect.properties[4].setValue(117.6);           // Softness
                shadowEffect.properties[0].setColorValue(1, 255, 255, 255);   // Color
            }
            else if (PPgraphics[i].components[j].displayName == "Directional Blur")
            {
                var directionalBlurEffect = PPgraphics[i].components[j];
                var lengthProp = directionalBlurEffect.properties[1];

                lengthProp.setTimeVarying(false);                        // Reset Length
                lengthProp.setValue(0);

                lengthProp.setTimeVarying(true);                         // Length
                lengthProp.addKey(PPgraphics[i].inPoint.seconds);
                lengthProp.addKey(PPgraphics[i].inPoint.seconds + 0.06);
                lengthProp.addKey(PPgraphics[i].outPoint.seconds);
                lengthProp.setValueAtKey(PPgraphics[i].inPoint.seconds, 14)
                lengthProp.setValueAtKey(PPgraphics[i].inPoint.seconds + 0.06, 0, true)
                lengthProp.setValueAtKey(PPgraphics[i].outPoint.seconds, 0.1, true)

            }
            // Settings that are determined by chance
            else if (PPgraphics[i].components[j].displayName == "Transform" && (effectChance < 0.25))
            {
                var transformEffect = PPgraphics[i].components[j];

                var uniformScaleProp = transformEffect.properties[2];
                var scaleProp = transformEffect.properties[3];
                var shutterAngleProp = transformEffect.properties[10];

                uniformScaleProp.setValue(true);                        // Uniform Scale

                scaleProp.setTimeVarying(false);                        // Reset Scale
                scaleProp.setValue(100);

                var inpt = PPgraphics[i].inPoint.seconds;
                var outpt = inpt + 0.76;
                var dur = (outpt - inpt);
                var increment = dur / 7;

                scaleProp.setTimeVarying(true);                         // Scale

                var bezierValues = [100, 114, 121, 126, 128, 129, 130];

                var currTime = inpt;
                for (var k = 0; k < bezierValues.length; k++)
                {
                    scaleProp.addKey(currTime);
                    scaleProp.setValueAtKey(currTime, bezierValues[k], true);
                    currTime += increment;
                }

                shutterAngleProp.setValue(360);                         // Shutter Angle

            }
            else if (PPgraphics[i].components[j].displayName == "Tint")
            {
                // set default tint color to white
                var currColor = "";
                var x = 255;
                var y = 255;
                var z = 255;

                // Loop until this color is unique from previous color
                while (true) {

                    var colorChance = Math.random();

                    if ( colorChance < 0.35 )
                    {
                        currColor = "green";
                        x = 50;
                        y = 255;
                        z = 50;
                    }
                    else if ( colorChance < 0.75 )
                    {
                        currColor = "blue";
                        x = 0;
                        y = 255;
                        z = 255;
                    }
                    else if ( colorChance < 0.8 )
                    {
                        currColor = "red";
                        x = 255;
                        y = 0;
                        z = 0;
                    }
                    else if ( colorChance < 0.85 )
                    {
                        currColor = "white";
                        x = 255;
                        y = 255;
                        z = 255;
                    }
                    else if ( colorChance < 0.95 )
                    {
                        currColor = "pink";
                        x = 255;
                        y = 0;
                        z = 255;
                    }
                    else {
                        currColor = "yellow";
                        x = 255;
                        y = 255;
                        z = 0;
                    }

                    // Update and break only if current color differs from previous color
                    if (currColor != prevColor)
                    {
                        prevColor = currColor;
                        break;
                    }
                }
                
                // Apply color as decided by algorithm
                var tintEffect = PPgraphics[i].components[j];
                tintEffect.properties[1].setColorValue(1, x, y, z, true);

                // Handle fade effect
                if ((effectChance < 0.5) &&
                    (effectChance > 0.25))
                {
                    var amountProperty = tintEffect.properties[2];

                    amountProperty.setTimeVarying(false);                    // Reset Amount to Tint
                    amountProperty.setValue(100);

                    amountProperty.setTimeVarying(true);                     // Tint

                    var inpt = PPgraphics[i].inPoint.seconds;
                    var outpt = PPgraphics[i].outPoint.seconds;
                    var midpt = (inpt + outpt) / 2;

                    amountProperty.addKey(inpt);
                    amountProperty.addKey(midpt);
                    amountProperty.addKey(outpt);

                    amountProperty.setValueAtKey(inpt, 100);
                    amountProperty.setValueAtKey(midpt, 0);
                    amountProperty.setValueAtKey(outpt, 100, true);
                }
            }
        }
    }
}

