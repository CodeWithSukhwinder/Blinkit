import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import { useCollapsibleContext } from '@r0b0t3d/react-native-collapsible'
import Animated, { useAnimatedStyle ,interpolate} from 'react-native-reanimated'
import Header from '@components/dashboard/Header'

const AnimatedHeader :FC<{showNotice:()=> void}>= ({showNotice}) =>  {
    const {scrollY} = useCollapsibleContext()

    const headerAnimatedStyle = useAnimatedStyle(() => {
        const opacity= interpolate(
            scrollY.value,
              [1, 120],
              [1,1]
        )
        return {opacity}
    })
  return (
    <Animated.View style={headerAnimatedStyle}>
    <Header showNotice={showNotice} />
  </Animated.View>
  )
}

export default AnimatedHeader

const styles = StyleSheet.create({})