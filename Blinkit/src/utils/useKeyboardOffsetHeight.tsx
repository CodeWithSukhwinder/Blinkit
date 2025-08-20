import { useEffect, useState } from "react";
import { Keyboard } from "react-native";


export default function useKeyboardOffsetHeight(){
    const [keyboardHeightOffset, setKeyboardHeightOffset]= useState(0)

    useEffect(() => {
        const keyboardWillAndroidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            e => {
                setKeyboardHeightOffset(e.endCoordinates.height);
            }
        );
        const keyboardWillAndroidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            e => {
                setKeyboardHeightOffset(0);
            }
        );
        const keyboardWillShowListener = Keyboard.addListener(
            'keyboardWillShow',
            e => {
                setKeyboardHeightOffset(e.endCoordinates.height);
            }
        );
        const keyboardWillHideListener = Keyboard.addListener(
            'keyboardWillHide',
            e => {
                setKeyboardHeightOffset(e.endCoordinates.height);
            }
        );

        return ()=>{
            keyboardWillAndroidHideListener.remove()
            keyboardWillAndroidShowListener.remove()
            keyboardWillHideListener.remove()
            keyboardWillShowListener.remove()
        }

       
    }, []);
    return  keyboardHeightOffset
}