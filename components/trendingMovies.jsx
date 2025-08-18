import { View, Text, TouchableWithoutFeedback } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const TrendingMovies = ({ data }) => {
  return (
    <View className="mb-8">
      <Text className="text-white text-xl mx-4 mb-5">TrendingMovies</Text>
      <Carousel
        loop
        width={400}
        height={250}
        data={data}
        renderItem={({ item }) => <MovieCard item={item} />}
      />
    </View>
  );
};

export default TrendingMovies;

const MovieCard = ({ item }) => {
  return (
    <TouchableWithoutFeedback>
      <Text className="text-white">Movie</Text>
    </TouchableWithoutFeedback>
  );
};
