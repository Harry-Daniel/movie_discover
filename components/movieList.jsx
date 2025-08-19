import { useRouter } from "expo-router";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import movieImage from "../assets/img/s7.jpg";
import { fallbackMoviePoster, image185 } from "../api/moviedb";

const { width, height } = Dimensions.get("window");

const MovieList = ({ title, data, hideSeeAll }) => {
  const router = useRouter();
  const handlePress = (item) => {
    router.push({ pathname: "/movie", params: { param: JSON.stringify(item) } });
  };
  const movieName = "Ant-Man and the Wasp: Quantumania";

  return (
    <View className="mb-8 space-y-4">
      <View className="mx-4 flex-row justify-between items-center">
        <Text className="text-white text-xl mb-4">{title}</Text>
        {!hideSeeAll && (
          <TouchableOpacity>
            <Text className="text-green-500 text-lg">See All</Text>
          </TouchableOpacity>
        )}
      </View>
      {/* movie row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
      >
        {data.map((item, index) => (
          <TouchableWithoutFeedback
            key={index}
            onPress={() => handlePress(item)}
          >
            <View className="space-y-1 mr-4">
              <Image
                // source={movieImage}
                source={{
                  uri: image185(item?.poster_path) || fallbackMoviePoster,
                }}
                className="rounded-3xl"
                style={{ width: width * 0.33, height: height * 0.22 }}
              />

              <Text className="text-neutral-300 ml-1">
                {item.title.length > 14
                  ? item.title.slice(0, 14) + "..."
                  : item.title}
              </Text>
            </View>
          </TouchableWithoutFeedback>
        ))}
      </ScrollView>
    </View>
  );
};

export default MovieList;
