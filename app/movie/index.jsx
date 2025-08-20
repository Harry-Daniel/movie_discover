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
import {
  fallbackMoviePoster,
  fetchMovieDetails,
  fetchMoviesCredit,
  fetchSimilarMovies,
  image500,
} from "../../api/moviedb";

const { width, height } = Dimensions.get("window");
const ios = Platform.OS == "ios";

const MovieScreen = () => {
  const { param } = useLocalSearchParams();
  const item = JSON.parse(param);
  const [isfavourite, setFavourite] = useState(false);
  const [cast, setCast] = useState([]);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [movie, setMovie] = useState({});

  const router = useRouter();

  useEffect(() => {
    // console.log(item.id);
    setLoading(true);
    getMovieDetails(item.id);
    getMovieCredits(item.id);
    getSimilarMovies(item.id);
  }, []);

  const getMovieDetails = async (id) => {
    const data = await fetchMovieDetails(id);
    // console.log(data);
    if (data) setMovie(data);

    setLoading(false);
  };

  const getMovieCredits = async (id) => {
    const data = await fetchMoviesCredit(id);
    // console.log(data);
    if (data && data.cast) setCast(data.cast);
  };

  const getSimilarMovies = async (id) => {
    const data = await fetchSimilarMovies(id);
    // console.log(data);
    if (data && data.results) setSimilarMovies(data.results);
  };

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
              // source={movieImage}
              source={{
                uri: image500(movie?.poster_path) || fallbackMoviePoster,
              }}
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
          {movie?.title}
        </Text>
      </View>
      {/* Status, release date, runtime */}
      {movie?.id ? (
        <Text className="text-neutral-400 font-semibold text-base text-center">
          {movie?.status} · {movie?.release_date?.split("-")[0]} ·{" "}
          {movie?.runtime} min
        </Text>
      ) : null}

      {/* genres */}
      {movie?.id ? (
        <View className="flex-row justify-center mx-4 space-x-2">
          {movie?.genres?.map((genre, index) => {
            const showDot = index + 1 != movie.genres.length;

            return (
              <Text key={index} className="text-neutral-400 font-semibold text-base text-center">
                {genre?.name}
                {showDot ? "·" : null}
              </Text>
            );
          })}
        </View>
      ) : null}
      {/* description */}
      {movie?.id ? (
        <Text className=" text-neutral-400 mx-4 tracking-wide">
          {movie?.overview}
        </Text>
      ) : null}

      {/* cast */}
      {cast.length > 0 && <Cast router={router} cast={cast} />}

      {/* similar movies */}
      {similarMovies.length > 0 && (
        <MovieList
          title="Similar Movies"
          data={similarMovies}
          hideSeeAll={true}
        />
      )}
    </ScrollView>
  );
};

export default MovieScreen;
