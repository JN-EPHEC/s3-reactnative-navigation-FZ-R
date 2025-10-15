import "react-native-reanimated";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PostListScreen from "./screens/PostListScreen";
import PostDetailScreen from "./screens/PostDetailScreen";
import { NavigationContainer } from "@react-navigation/native";

export type RootStackParamList = {
  PostList: undefined;
  PostDetail: { postId: string; title: string; content: string };
};

export default function RootLayout() {
  const Stack = createNativeStackNavigator<RootStackParamList>();

  return <>{
    /* Your code here for the stack navigator */
  
    <Stack.Navigator>
      <Stack.Screen name="PostDetail" component={PostDetailScreen} />
      <Stack.Screen name="PostList" component={PostListScreen} />
    </Stack.Navigator>
    
    
    }</>;
}
