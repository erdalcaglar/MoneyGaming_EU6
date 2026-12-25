import React from 'react';
import { StyleSheet, Text as RNText, TextProps, TextStyle } from 'react-native';
import { fonts } from '../theme';

/**
 * Drop-in Text that sets everything in Barlow. Custom fonts come as one file
 * per weight, so `fontWeight` is translated into the matching family here.
 */
export const Text: React.FC<TextProps> = ({ style, ...rest }) => {
  const flat = (StyleSheet.flatten(style) ?? {}) as TextStyle;
  const { fontWeight, ...other } = flat;
  const bold = fontWeight === 'bold' || Number(fontWeight ?? 400) >= 600;
  return <RNText {...rest} style={[{ fontFamily: bold ? fonts.bold : fonts.body }, other]} />;
};
