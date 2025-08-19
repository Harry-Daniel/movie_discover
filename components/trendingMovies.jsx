import { Dimensions, Image } from "react-native";
import { View, Text, TouchableWithoutFeedback } from "react-native";
import movieImage from "../assets/img/family_meeting.jpg";
import Carousel from "react-native-reanimated-carousel";
import { useRouter } from "expo-router";
import { fallbackMoviePoster, image500 } from "../api/moviedb";

const { width, height } = Dimensions.get("window");

const TrendingMovies = ({ data }) => {
  const router = useRouter();
  const handlePress = (item) => {
    router.push({
      pathname: "/movie",
      params: { param: JSON.stringify(item) },
    });
  };

  return (
    <View className="mb-8">
      <Text className="text-white text-xl mx-4 mb-5">Trending</Text>
      <Carousel
        autoPlay
        loop
        width={width}
        height={250}
        data={data}
        renderItem={({ item }) => (
          <MovieCard item={item} handlePress={handlePress} />
        )}
      />
    </View>
  );
};

export default TrendingMovies;

const MovieCard = ({ item, handlePress }) => {
  // console.log('item.poster_path',item.poster_path);
  return (
    <TouchableWithoutFeedback onPress={() => handlePress(item)}>
      <Image
        // source={movieImage}
        source={{ uri: image500(item?.poster_path) || fallbackMoviePoster }}
        style={{
          width: width * 0.95,
          height: height * 0.4,
          objectFit: "fill",
        }}
        className="rounded-3xl flex-1 justify-center items-center m-auto"
      />
    </TouchableWithoutFeedback>
  );
};
