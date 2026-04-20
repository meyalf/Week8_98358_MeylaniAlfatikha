import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getPosts } from "../../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    getPosts().then((res) => {
      if (res.status === 200) {
        setPosts(res.data);
      } else {
        console.log("error");
      }
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10, backgroundColor: "#fff", elevation: 3 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>All Posts</Text>
        <Pressable
          style={{ backgroundColor: "#4CAF50", padding: 10, borderRadius: 8 }}
          onPress={() => router.push({ pathname: "/addPost" })}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>+ Add New Post</Text>
        </Pressable>
      </View>

      <ScrollView>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={{ padding: 10, borderWidth: 1, margin: 5 }}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: { id: post.id, userId: post.userId },
              })
            }
          >
            <Text>Post Number: {post.id}</Text>
            <Text>Title: {post.title}</Text>
            <Text>Body: {post.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}