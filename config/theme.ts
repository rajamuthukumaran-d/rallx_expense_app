export const palatte = {
  primary: {
    100: '#fbb4ff',
    200: '#ca87ec',
    300: '#6e318f',
    400: '#6e318f',
    500: '#420264',
    600: '#702A65',
  },
  blue: {
    500: '#051937',
  },
  white: {
    100: '#fff',
    200: '#fdfdfd',
    300: '#ddd',
    400: '#aaa',
  },
  black: {
    50: 'rgba(48, 48, 48, 0.75)',
    100: '#000',
    200: '#101010',
    300: '#333',
    400: '#363636',
  },
  red: {
    500: '#EB5757',
  },
  green: {
    500: '#1EFC1E',
  },
}

export const colors = {
  purple100: palatte.primary[100],
  purple200: palatte.primary[200],
  purple300: palatte.primary[300],
  purple400: palatte.primary[400],
  main: palatte.primary[500],

  positive: palatte.green[500],
  negative: palatte.red[500],

  textW: palatte.white[100],
  textB: palatte.black[100],

  bgD: palatte.black[100],
  bgDL: palatte.black[50],
  bgL: palatte.white[200],
}
