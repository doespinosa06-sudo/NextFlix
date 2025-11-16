/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: string
) {
  const theme = 'light';
  const colorFromProps = props[theme as keyof typeof props];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return '#11181C';
  }
}
