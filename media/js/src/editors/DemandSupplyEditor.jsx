import React from 'react';
import EditableControl from '../form-components/EditableControl.jsx';
import RangeEditor from '../form-components/RangeEditor.jsx';
import AreaConfiguration from './AreaConfiguration.jsx';
import { handleFormUpdate } from '../utils.js';
import { getKatexEl, lineFunction } from '../katexUtils.jsx';

export default class DemandSupplyEditor extends React.Component {
    render() {
        return <React.Fragment>
            <h3>Function</h3>
            <div className="row">
                {getKatexEl('y=mx+b')}
                <div className="col">
                    <div>
                        {getKatexEl(lineFunction(
                            'Orange', this.props.gLine1Slope,
                            this.props.gLine1OffsetY))}
                    </div>
                    <div>
                        {getKatexEl(lineFunction(
                            'Blue', this.props.gLine2Slope,
                            this.props.gLine2OffsetY))}
                    </div>
                </div>
                {this.props.gType === 13 && (
                    <div className="col">
                        <div>
                            {getKatexEl(lineFunction(
                                'Right Orange', this.props.gLine3Slope,
                                this.props.gLine3OffsetY))}
                        </div>
                        <div>
                            {getKatexEl(lineFunction(
                                'Right Blue', this.props.gLine4Slope,
                                this.props.gLine4OffsetY))}
                        </div>
                    </div>
                )}
            </div>
            <hr />
            {this.props.displaySliders && (
                <div>
                    <h3>Slope</h3>
                    <RangeEditor
                        label="\text{Orange line slope}"
                        id="gLine1Slope"
                        value={this.props.gLine1Slope}
                        min={0}
                        max={5}
                        showOverrideButton={true}
                        overrideLabel='Vertical'
                        overrideValue={999}
                        showOverride2Button={true}
                        override2Label='Horizontal'
                        override2Value={0}
                        disabled={this.props.disabled}
                        handler={handleFormUpdate.bind(this)} />
                    <RangeEditor
                        label="\text{Blue line slope}"
                        id="gLine2Slope"
                        min={-5}
                        max={0}
                        value={this.props.gLine2Slope}
                        showOverrideButton={true}
                        overrideLabel='Vertical'
                        overrideValue={-999}
                        showOverride2Button={true}
                        override2Label='Horizontal'
                        override2Value={0}
                        disabled={this.props.disabled}
                        handler={handleFormUpdate.bind(this)} />
                    {this.props.gType === 13 && (
                        <>
                            <RangeEditor
                                label="\text{Right graph: Orange line slope}"
                                id="gLine3Slope"
                                value={this.props.gLine3Slope}
                                min={0}
                                max={5}
                                showOverrideButton={true}
                                overrideLabel='Vertical'
                                overrideValue={999}
                                showOverride2Button={true}
                                override2Label='Horizontal'
                                override2Value={0}
                                disabled={this.props.disabled}
                                handler={handleFormUpdate.bind(this)} />
                            <RangeEditor
                                label="\text{Right graph: Blue line slope}"
                                id="gLine4Slope"
                                min={-5}
                                max={0}
                                value={this.props.gLine4Slope}
                                showOverrideButton={true}
                                overrideLabel='Vertical'
                                overrideValue={-999}
                                showOverride2Button={true}
                                override2Label='Horizontal'
                                override2Value={0}
                                disabled={this.props.disabled}
                                handler={handleFormUpdate.bind(this)} />
                        </>
                    )}
                </div>
            )}

            {this.props.displayLabels && (
                <React.Fragment>
                    <h3>Labels</h3>
                    <div className="d-flex flex-wrap">
                        <div className="row align-items-end">
                            <div className="col">
                                <EditableControl
                                    id="gLine1Label"
                                    name="Orange line label"
                                    value={this.props.gLine1Label}
                                    valueEditable={true}
                                    isInstructor={true}
                                    disabled={this.props.disabled}
                                    updateGraph={this.props.updateGraph} />
                            </div>
                            <div className="col">
                                <EditableControl
                                    id="gLine2Label"
                                    name="Blue line label"
                                    value={this.props.gLine2Label}
                                    valueEditable={true}
                                    isInstructor={true}
                                    disabled={this.props.disabled}
                                    updateGraph={this.props.updateGraph} />
                            </div>
                        </div>
                        <div className="row align-items-end">
                            <div className="col">
                                <EditableControl
                                    id="gXAxisLabel"
                                    name="X-axis label"
                                    value={this.props.gXAxisLabel}
                                    valueEditable={true}
                                    isInstructor={true}
                                    disabled={this.props.disabled}
                                    updateGraph={this.props.updateGraph} />
                            </div>
                            <div className="col">
                                <EditableControl
                                    id="gYAxisLabel"
                                    name="Y-axis label"
                                    value={this.props.gYAxisLabel}
                                    valueEditable={true}
                                    isInstructor={true}
                                    disabled={this.props.disabled}
                                    updateGraph={this.props.updateGraph} />
                            </div>
                        </div>
                        <div className="row align-items-end">
                            <div className="col">
                                <EditableControl
                                    id="gIntersectionLabel"
                                    name="Intersection point label"
                                    value={this.props.gIntersectionLabel}
                                    valueEditable={true}
                                    isInstructor={true}
                                    disabled={this.props.disabled}
                                    updateGraph={this.props.updateGraph} />
                            </div>
                            <div className="col">
                                <EditableControl
                                    id="gIntersectionHorizLineLabel"
                                    name="Intersection&apos;s horizontal line label"
                                    value={this.props.gIntersectionHorizLineLabel}
                                    valueEditable={true}
                                    isInstructor={true}
                                    disabled={this.props.disabled}
                                    updateGraph={this.props.updateGraph} />
                            </div>
                            <div className="col">
                                <EditableControl
                                    id="gIntersectionVertLineLabel"
                                    name="Intersection&apos;s vertical line label"
                                    value={this.props.gIntersectionVertLineLabel}
                                    valueEditable={true}
                                    isInstructor={true}
                                    disabled={this.props.disabled}
                                    updateGraph={this.props.updateGraph} />
                            </div>
                        </div>
                    </div>
                </React.Fragment>
            )}

            {this.props.displayLabels && this.props.gType === 13 && (
                <>
                    <h3>Right-hand graph labels</h3>
                    <div className="d-flex flex-wrap justify-content-between align-items-end">
                        <div className="col-6">
                            <EditableControl
                                id="gLine3Label"
                                name="Orange line label"
                                value={this.props.gLine3Label}
                                valueEditable={true}
                                isInstructor={true}
                                disabled={this.props.disabled}
                                updateGraph={this.props.updateGraph} />
                        </div>
                        <div className="col-6">
                            <EditableControl
                                id="gLine4Label"
                                name="Blue line label"
                                value={this.props.gLine4Label}
                                valueEditable={true}
                                isInstructor={true}
                                disabled={this.props.disabled}
                                updateGraph={this.props.updateGraph} />
                        </div>
                        <div className="col-6">
                            <EditableControl
                                id="gXAxis2Label"
                                name="X-axis label"
                                value={this.props.gXAxis2Label}
                                valueEditable={true}
                                isInstructor={true}
                                disabled={this.props.disabled}
                                updateGraph={this.props.updateGraph} />
                        </div>
                        <div className="col-6">
                            <EditableControl
                                id="gYAxis2Label"
                                name="Y-axis label"
                                value={this.props.gYAxis2Label}
                                valueEditable={true}
                                isInstructor={true}
                                disabled={this.props.disabled}
                                updateGraph={this.props.updateGraph} />
                        </div>
                        <div className="col-4">
                            <EditableControl
                                id="gIntersection2Label"
                                name="Intersection point label"
                                value={this.props.gIntersection2Label}
                                valueEditable={true}
                                isInstructor={true}
                                disabled={this.props.disabled}
                                updateGraph={this.props.updateGraph} />
                        </div>
                        <div className="col-4">
                            <EditableControl
                                id="gIntersection2HorizLineLabel"
                                name="Intersection&apos;s horizontal line label"
                                value={this.props.gIntersection2HorizLineLabel}
                                valueEditable={true}
                                isInstructor={true}
                                disabled={this.props.disabled}
                                updateGraph={this.props.updateGraph} />
                        </div>
                        <div className="col-4">
                            <EditableControl
                                id="gIntersection2VertLineLabel"
                                name="Intersection&apos;s vertical line label"
                                value={this.props.gIntersection2VertLineLabel}
                                valueEditable={true}
                                isInstructor={true}
                                disabled={this.props.disabled}
                                updateGraph={this.props.updateGraph} />
                        </div>
                    </div>
                </>
            )}

            {this.props.showAUC && (
                <>
                    <AreaConfiguration
                        displayLabels={this.props.displayLabels}
                        gAreaConfiguration={this.props.gAreaConfiguration}
                        gIsAreaDisplayed={this.props.gIsAreaDisplayed}

                        gAreaAName={this.props.gAreaAName}
                        gAreaBName={this.props.gAreaBName}
                        gAreaCName={this.props.gAreaCName}

                        updateGraph={this.props.updateGraph}
                    />
                </>

            )}
        </React.Fragment>;
    }
}
