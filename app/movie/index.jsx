import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  Image,
  Dimensions,
} from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { HeartIcon } from "react-native-heroicons/solid";
import movieImage from "../../assets/img/s7.jpg";
import { LinearGradient } from "expo-linear-gradient";
import Cast from "../../components/cast";
import MovieList from "../../components/movieList";
import Loading from "../../components/loading";

const { width, height } = Dimensions.get("window");
const ios = Platform.OS == "ios";

const MovieScreen = () => {
  const { param } = useLocalSearchParams();
  const item=JSON.parse(param)
  const [isfavourite, setFavourite] = useState(false);
  const [cast, setCast] = useState([1, 2, 3, 4, 5]);
  const [similarMovies, setSimilarMovies] = useState([1, 2, 3, 4, 5]);
  const [loading, setLoading] = useState(false);
console.log(item);
  const router = useRouter();

  const movieName = "Ant-Man and the Wasp: Quantumania";
  const movieDescription =
    "'Ant-Man and The Wasp' features Scott Lang, the Ant-Man, and Hope van Dyne, the Wasp, as they team up with Hope's parents, Hank Pym and Janet van Dyne, on a mission into the Quantum Realm. They encounter strange new creatures and face challenges that push their limits. The story also explores Scott's life as both a superhero and a father, and delves into the mysteries surrounding Janet's time in the Quantum Realm. ";
  useEffect(() => {
    // console.log(item.id);
  }, []);
  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 20 }}
      className="flex-1 bg-neutral-900"
    >
      <StatusBar style="light" />
      {/* Back button and Movie Poster */}
      <View className="w-full">
        <SafeAreaView
          className={`absolute z-20 w-full flex-row justify-between items-center px-4 ${ios ? "" : "mt-10"}`}
        >
          <TouchableOpacity
            className="rounded-xl p-1 bg-green-500 justify-center items-center"
            onPress={() => router.back()}
          >
            <ChevronLeftIcon size="28" strokeWidth={2.5} color={"white"} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setFavourite(!isfavourite)}>
            <HeartIcon size="35" color={isfavourite ? "#4ade80" : "white"} />
          </TouchableOpacity>
        </SafeAreaView>

        {loading ? (
          <Loading />
        ) : (
          <View className="relative">
            <Image
              source={movieImage}
              style={{ width: width, height: height * 0.55 }}
            />
            <LinearGradient
              colors={["transparent", "rgba(23,23,23,0.8)", "rgba(23,23,23,1)"]}
              style={{
                width: width,
                height: height * 0.4,
              }}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              className="absolute bottom-0"
            />
          </View>
        )}
      </View>

      {/* Movie Details View */}
      <View style={{ marginTop: -(height * 0.09) }} className="space-y-3">
        {/* Title */}
        <Text className="text-white text-center text-3xl font-bold tracking-wider">
          {movieName}
        </Text>
      </View>
      {/* Status, release date, runtime */}
      <Text className="text-neutral-400 font-semibold text-base text-center">
        Released · 2020 · 170 min
      </Text>

      {/* genres */}
      <View className="flex-row justify-center mx-4 space-x-2">
        <Text className="text-neutral-400 font-semibold text-base text-center">
          Action ·{" "}
        </Text>
        <Text className="text-neutral-400 font-semibold text-base text-center">
          Thriller ·{" "}
        </Text>
        <Text className="text-neutral-400 font-semibold text-base text-center">
          Comedy
        </Text>
      </View>

      {/* description */}
      <Text className=" text-neutral-400 mx-4 tracking-wide">
        {movieDescription}
      </Text>

      {/* cast */}
      <Cast router={router} cast={cast} />

      {/* similar movies */}
      {/* <MovieList
        title="Similar Movies"
        data={similarMovies}
        hideSeeAll={true}
      /> */}
    </ScrollView>
  );
};

export default MovieScreen;
