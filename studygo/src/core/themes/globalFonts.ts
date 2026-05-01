import { Text, TextInput } from 'react-native';

type WithDefaultProps = {
  defaultProps?: {
    style?: unknown;
  };
};

export function applyGlobalMontserratFont() {
  const TextAny = Text as unknown as WithDefaultProps;
  const TextInputAny = TextInput as unknown as WithDefaultProps;

  TextAny.defaultProps = TextAny.defaultProps || {};
  TextInputAny.defaultProps = TextInputAny.defaultProps || {};

  TextAny.defaultProps.style = [
    { fontFamily: 'Montserrat_400Regular' },
    TextAny.defaultProps.style,
  ];

  TextInputAny.defaultProps.style = [
    { fontFamily: 'Montserrat_400Regular' },
    TextInputAny.defaultProps.style,
  ];
}
