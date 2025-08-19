import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import castImage from "../assets/img/family_meeting.jpg";

const Cast = ({ cast, router }) => {
  const personName = "Keanu Reeves";
  const characterName = "John Wick";

  const handlePress = (person) => {
    router.push({ pathname: "/person", params: person });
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
              <Image source={castImage} className="rounded-2xl h-24 w-20" />
            </View>

            <Text className="text-white text-xs mt-1">
              {characterName.length > 10
                ? characterName.slice(0, 10) + "..."
                : characterName}
            </Text>
            <Text className="text-neutral-400 text-xs mt-1">
              {characterName.length > 10
                ? personName.slice(0, 10) + "..."
                : personName}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default Cast;
