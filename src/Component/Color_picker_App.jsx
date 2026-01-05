import { useState } from "react"
import "./Color_picker.css"
export const ColorPicker = () => {
    const [color, setColor] = useState("#ffffffad");

    const handlerColorChanges = (e) => {
        setColor(e.target.value)
    }
    return (
        <>
            <div className="main_body">
                <div className="color_picker_container">
                    <h2 className="heading">Color Picker</h2>
                    <div className="selected_color" style={{ backgroundColor: color }}>
                        <p>Selected color:{color} </p>
                    </div>
                    <label className="color_selecter">Select Color :</label>
                    <input className="input_filed" type="color" value={color} onChange={handlerColorChanges} />
                </div>
            </div>

        </>
    )
}