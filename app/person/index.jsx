import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Platform, TouchableOpacity } from "react-native";
import { View, Text, Dimensions, ScrollView, SafeAreaView } from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { HeartIcon } from "react-native-heroicons/solid";
import personImage from "../../assets/img/s7.jpg";
import MovieList from "../../components/movieList";
import Loading from "../../components/loading";

const { width, height } = Dimensions.get("window");
const ios = Platform.OS == "ios";

const PersonScreen = () => {
  const router = useRouter();
  const [isfavourite, setFavourite] = useState(false);
  const [personMovies, setPersonMovies] = useState([1, 2, 3, 4]);
  const [loading, setLoading] = useState(false);

  const personName = "Keanu Reeves";
  const personPlaceOfBirth = "London, United Kingdom";
  const personGender = "Male";
  const personBirthdate = "1964-09-02";
  const personKnownFor = "Acting";
  const personPopularity = 64.23;
  const personBiography =
    "Keanu Reeves, born September 2, 1964, is a Canadian actor known for diverse roles in action films like Speed and The Matrix and dramatic roles in movies like My Own Private Idaho. He was born in Beirut, Lebanon, to a showgirl mother and a geologist father. His name, 'Keanu,' means 'cool breeze over the mountains' in Hawaiian. He's also known for his involvement in the band Dogstar and for his philanthropic efforts. ";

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
                  source={personImage}
                  style={{ height: height * 0.43, width: width * 0.74 }}
                />
              </View>
            </View>
          </View>
          <View className="mt-6">
            <Text className="text-3xl text-white font-bold text-center">
              {personName}
            </Text>
            <Text className="text-base text-neutral-500 text-center">
              {personPlaceOfBirth}
            </Text>
          </View>
          <View className="mx-3 mt-6 flex-row justify-between items-center bg-neutral-700 rounded-full p-4">
            <View className="border-r-2 border-r-neutral-400 px-2  items-center">
              <Text className="text-white font-semibold">Gender</Text>
              <Text className="text-sm text-neutral-300 ">{personGender}</Text>
            </View>

            <View className="border-r-2 border-r-neutral-400 px-2  items-center">
              <Text className="text-white font-semibold">Birthday</Text>
              <Text className="text-sm text-neutral-300 ">
                {personBirthdate}
              </Text>
            </View>

            <View className="border-r-2 border-r-neutral-400 px-2  items-center">
              <Text className="text-white font-semibold">Known for</Text>
              <Text className="text-sm text-neutral-300 ">
                {personKnownFor}
              </Text>
            </View>

            <View className=" px-2  items-center">
              <Text className="text-white font-semibold">Popularity</Text>
              <Text className="text-sm text-neutral-300 ">
                {personPopularity}
              </Text>
            </View>
          </View>
          {/* Biography */}
          <View className="my-6 mx-4 space-y-2">
            <Text className="text-white text-lg">Biography</Text>
            <Text className="text-neutral-400 tracking-wide">
              {personBiography}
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
