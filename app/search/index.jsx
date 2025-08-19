import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { View, Text, Dimensions, SafeAreaView, TextInput } from "react-native";
import { XMarkIcon } from "react-native-heroicons/outline";
import movieImage from "../../assets/img/s7.jpg";
import movieTime from "../../assets/img/movieTime.jpg";
import Loading from "../../components/loading";
const { width, height } = Dimensions.get("window");
const ios = Platform.OS == "ios";

const SearchScreen = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([1,2,3,4,5]);
  const movieName = "Ant-Man and the Wasp: Quantumania";

  return (
    <SafeAreaView className="bg-neutral-800 flex-1">
      <StatusBar style="light" />
      <View
        className={`mx-4 mb-3 flex-row justify-between items-center  border border-neutral-500 rounded-full ${ios ? "-mb-2" : "mt-10"}`}
      >
        <TextInput
          placeholder="Search Movie"
          placeholderTextColor={"lightgray"}
          className="pb-1 pl-6 flex-1 font-semibold text-white tracking-wider"
        />

        <TouchableOpacity
          onPress={() => router.push({ pathname: "/" })}
          className="rounded-full p-3 m-1 bg-neutral-500"
        >
          <XMarkIcon size="25" color="white" />
        </TouchableOpacity>
      </View>

      {/* results */}
      {loading ? (
        <Loading />
      ) : results.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          className="space-y-3"
        >
          <Text className="text-white font-semibold ml-1 mb-3">
            Results({results.length})
          </Text>
          <View className="flex-row justify-between flex-wrap">
            {results.map((item, index) => (
              <TouchableWithoutFeedback
                key={index}
                onPress={() =>
                  router.push({ pathname: "/movie", params: { item: item } })
                }
              >
                <View className="space-y-2 mb-4">
                  <Image
                    className="rounded-3xl"
                    source={movieImage}
                    style={{
                      width: width * 0.44,
                      height: height * 0.3,
                    }}
                  />
                  <Text className="text-neutral-400 ml-1">
                    {movieName.length > 22
                      ? movieName.slice(0, 22) + "..."
                      : movieName}
                  </Text>
                </View>
              </TouchableWithoutFeedback>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View className="flex-col justify-center items-center gap-4">
          <Image source={movieTime} className="h-96 w-96" />
          <Text className="text-neutral-400 ml-1">Movie not found</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default SearchScreen;
