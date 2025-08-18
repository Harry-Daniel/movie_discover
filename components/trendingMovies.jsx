import { Dimensions, Image } from "react-native";
import { View, Text, TouchableWithoutFeedback } from "react-native";
import movieImage from "../assets/img/family_meeting.jpg";
import Carousel from "react-native-reanimated-carousel";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

const TrendingMovies = ({ data }) => {
  const router = useRouter();
  const handleClick = (item) => {
    router.push({
      pathname: "/movie",
      params: { item: item },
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
          <MovieCard item={item} handleClick={handleClick} />
        )}
      />
    </View>
  );
};

export default TrendingMovies;

const MovieCard = ({ item, handleClick }) => {
  return (
    <TouchableWithoutFeedback onPress={()=>handleClick(item)}>
      <Image
        source={movieImage}
        style={{
          width: width * 0.95,
          height: height * 0.4,
        }}
        className="rounded-3xl flex-1 justify-center items-center m-auto"
      />
    </TouchableWithoutFeedback>
  );
};
