import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import castImage from "../assets/img/family_meeting.jpg";
import { fallbackPersonImage, image185 } from "../api/moviedb";

const Cast = ({ cast, router }) => {

  const handlePress = (person) => {
    router.push({ pathname: "/person", params: {params:JSON.stringify(person)} });
  };
  return (
    <View className="my-6">
      <Text className="text-white text-lg mx-4 mb-5">Top Cast</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
      >
        {cast?.map((person, index) => (
          <TouchableOpacity
            onPress={() => handlePress(person)}
            key={index}
            className="mr-4 items-center"
          >
            <View className="overflow-hidden rounded-full h-20 w-20 items-center border border-neutral-500">
              <Image 
              // source={castImage} 
              source={{uri:image185(person?.profile_path)||fallbackPersonImage}}
              className="rounded-2xl h-24 w-20" />
            </View>

            <Text className="text-white text-xs mt-1">
              {person?.character.length > 10
                ? person?.character.slice(0, 10) + "..."
                : person?.character}
            </Text>
            <Text className="text-neutral-400 text-xs mt-1">
              {person?.original_name.length > 10
                ? person?.original_name.slice(0, 10) + "..."
                : person?.original_name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default Cast;
