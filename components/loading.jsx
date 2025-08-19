import { View, Text, Dimensions } from "react-native";
import * as Progress from "react-native-progress";

const { width, height } = Dimensions.get("window");

const Loading = () => {
  return (
    <View
      style={{ height, width }}
      className="absolute flex-row justify-center items-center"
    >

        <Progress.CircleSnail thickness={12} size={160} color="#22c55e"/>
    </View>
  );
};

export default Loading;
