import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  Platform,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Bars3BottomLeftIcon,
  MagnifyingGlassIcon,
} from "react-native-heroicons/outline";
import TrendingMovies from "../components/trendingMovies";
import { useState } from "react";
import MovieList from "../components/movieList";
import { useRouter } from "expo-router";
import Loading from "../components/loading";
const ios = Platform.OS == "ios";

const Home = () => {
  const [trending, setTrending] = useState([1, 2, 3]);
  const [upcoming, setUpcoming] = useState([1, 2, 3]);
  const [topRated, setTopRated] = useState([1, 2, 3]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  return (
    <View className="flex-1 bg-neutral-800">
      {/*Serch bar and logo  */}
      <SafeAreaView className={ios ? "-mb-2" : "mb-3"}>
        <StatusBar style="light" />
        <View className=" flex-row justify-between items-center mx-4">
          <Bars3BottomLeftIcon size="30" strokeWidth={2} color="white" />{" "}
          <Text className="text-white text-3xl font-bold">
            <Text className="text-green-500">M</Text>SH
          </Text>
          <TouchableOpacity
            onPress={() => router.push({ pathname: "/search" })}
          >
            <MagnifyingGlassIcon size="30" strokeWidth={2} color="white" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      {loading ? (
        <Loading />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 10 }}
        >
          {/* Trending Movies Carousel */}
          <TrendingMovies data={trending} />

          {/* Upcoming movies row */}
          <MovieList title="Upcoming" data={upcoming} />

          {/* Top rated movies row */}
          <MovieList title="Top Rated" data={topRated} />
        </ScrollView>
      )}
    </View>
  );
};

export default Home;
