import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { RFValue } from 'react-native-responsive-fontsize'
import  Icon  from 'react-native-vector-icons/Ionicons'
import { Colors, Fonts } from '@utils/Constants'
import RollingBar from 'react-native-rolling-bar'
import CustomText from '@components/ui/CustomText'

const SearchBar = () => {
  return (
    <TouchableOpacity style={styles.Container} activeOpacity={0.8}>
      <Icon name='search' color={Colors.text} size={RFValue(20)}/>
      <RollingBar defaultStyle={false}
      interval={3000}
      customStyle={styles.textContainer}>
        <CustomText variant="h6" fontFamily={Fonts.Medium}>
          Search "sweets"
        </CustomText>
        <CustomText variant="h6" fontFamily={Fonts.Medium}>
          Search "Milk"
        </CustomText>
        <CustomText variant="h6" fontFamily={Fonts.Medium}>
          Search "Ata, Dal, rice"
        </CustomText>
        <CustomText variant="h6" fontFamily={Fonts.Medium}>
          Search "Chips"
        </CustomText>
        <CustomText variant="h6" fontFamily={Fonts.Medium}>
          Search "Pooja Thali"
        </CustomText>
        <CustomText variant="h6" fontFamily={Fonts.Medium}>
          Search "Biscuits"
        </CustomText>
      </RollingBar>
      <View style={styles.divider}/>
      <Icon name='mic' size={RFValue(20)} color={Colors.text}/>

    </TouchableOpacity>
  )
}

export default SearchBar

const styles = StyleSheet.create({
  Container:{
    backgroundColor:'#F3F4F7',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    borderRadius:10,
    borderWidth:0.6,
    borderColor:Colors.border,
    marginTop:15,
    overflow:'hidden',
    marginHorizontal:10,
    paddingHorizontal:10,

  },
  textContainer:{
    width:'90%',
    paddingLeft:10,
    height:50
  },
  divider:{
    width:1,
    height:24,
    backgroundColor:'#ddd',
    marginHorizontal:10
  }
})