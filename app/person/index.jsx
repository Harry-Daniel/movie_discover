import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Image, Platform, TouchableOpacity } from "react-native";
import { View, Text, Dimensions, ScrollView, SafeAreaView } from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { HeartIcon } from "react-native-heroicons/solid";
import personImage from "../../assets/img/s7.jpg";
import MovieList from "../../components/movieList";
import Loading from "../../components/loading";
import {
  fallbackPersonImage,
  fetchPersonDetails,
  fetchPersonMovies,
  fetchSimilarMovies,
  image342,
} from "../../api/moviedb";

const { width, height } = Dimensions.get("window");
const ios = Platform.OS == "ios";

const PersonScreen = () => {
  const { params } = useLocalSearchParams();
  const personInfo = JSON.parse(params);
  const router = useRouter();
  const [isfavourite, setFavourite] = useState(false);
  const [personMovies, setPersonMovies] = useState([]);
  const [person, setPerson] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // console.log(personInfo);
    getPersonDetails(personInfo.id);
    getPersonMovies(personInfo.id)
  }, []);

  const getPersonDetails = async (id) => {
    const data = await fetchPersonDetails(id);
    // console.log(data);
    if (data) setPerson(data);
    setLoading(false);
  };

  const getPersonMovies = async (id) => {
    const data = await fetchPersonMovies(id);
    // console.log(data);
    if (data && data.cast) setPersonMovies(data.cast);
    setLoading(false);
  };



  return (
    <ScrollView
      className="flex-1 bg-neutral-900"
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      <StatusBar style="light" />
      <SafeAreaView
        className={`  w-full flex-row justify-between items-center px-4 ${ios ? "" : "my-10"}`}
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

      {/* person details */}
      {loading ? (
        <Loading />
      ) : (
        <View>
          <View
            className="flex-row justify-center "
            style={{
              shadowColor: "white",
              shadowRadius: 40,
              shadowOffset: { width: 0, height: 5 },
              shadowOpacity: 1,
            }}
          >
            <View
              className="items-center rounded-full justify-center h-72 w-72 border-2 border-neutral-500"
              style={
                !ios
                  ? {
                      shadowColor: "white",
                      shadowRadius: 40,
                      shadowOffset: { width: 0, height: 5 },
                      shadowOpacity: 1,
                      backgroundColor: "white",
                      elevation: 37,
                    }
                  : null
              }
            >
              <View className="items-center rounded-full overflow-hidden h-72 w-72 border-2 border-neutral-500">
                <Image
                  // source={personImage}
                  source={{
                    uri: image342(person?.profile_path) || fallbackPersonImage,
                  }}
                  style={{ height: height * 0.43, width: width * 0.74 }}
                />
              </View>
            </View>
          </View>
          <View className="mt-6">
            <Text className="text-3xl text-white font-bold text-center">
              {person?.name}
            </Text>
            <Text className="text-base text-neutral-500 text-center">
              {person.place_of_birth}
            </Text>
          </View>
          <View className="mx-3 mt-6 flex-row justify-between items-center bg-neutral-700 rounded-full p-4">
            <View className="border-r-2 border-r-neutral-400 px-2  items-center">
              <Text className="text-white font-semibold">Gender</Text>
              <Text className="text-sm text-neutral-300 ">
                {person?.gender == 1 ? "Female" : "Male"}
              </Text>
            </View>

            <View className="border-r-2 border-r-neutral-400 px-2  items-center">
              <Text className="text-white font-semibold">Birthday</Text>
              <Text className="text-sm text-neutral-300 ">
                {person?.birthday}
              </Text>
            </View>

            <View className="border-r-2 border-r-neutral-400 px-2  items-center">
              <Text className="text-white font-semibold">Known for</Text>
              <Text className="text-sm text-neutral-300 ">
                {person?.known_for_department}
              </Text>
            </View>

            <View className=" px-2  items-center">
              <Text className="text-white font-semibold">Popularity</Text>
              <Text className="text-sm text-neutral-300 ">
                {person?.popularity?.toFixed(2)} %
              </Text>
            </View>
          </View>
          {/* Biography */}
          <View className="my-6 mx-4 space-y-2">
            <Text className="text-white text-lg">Biography</Text>
            <Text className="text-neutral-400 tracking-wide">
              {person?.biography || "N/A"}
            </Text>
          </View>

          {/* movies */}
          <MovieList title="Movies" data={personMovies} hideSeeAll={true} />
        </View>
      )}
    </ScrollView>
  );
};

export default PersonScreen;
