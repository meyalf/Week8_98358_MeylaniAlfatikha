import { getPostDetail, getUserDetail, getComments } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getUserData();
      fetchComments();
    }
  }, [id, userId]);

  const getUserData = () => {
    getUserDetail(Number(userId)).then((res) => {
      if (res.status === 200) {
        setUser(res.data);
        console.log(res.data);
      } else {
        console.log("error");
      }
    });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id)).then((res) => {
      if (res.status === 200) {
        setPost(res.data);
        console.log(res.data);
      } else {
        console.log("error");
      }
    });
  };

const fetchComments = () => {
    getComments(Number(id)).then((res) => {
      if (res.status === 200) {
        setComments(res.data);
      }
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Post Detail */}
      <View style={styles.postCard}>
        <Text style={styles.postTitle}>{post?.title}</Text>
        <Text style={styles.postBody}>{post?.body}</Text>
      </View>

      {/* Post Created By */}
      <View style={styles.authorCard}>
        <Text style={styles.sectionLabel}>Post Created By</Text>
        <Text style={styles.authorText}>Name: {user?.name}</Text>
        <Text style={styles.authorText}>Email: {user?.email}</Text>
      </View>

      {/* Comments Section */}
      <Text style={styles.commentHeader}>
        💬 Comments ({comments.length})
      </Text>

      {comments.map((comment) => (
        <View key={comment.id} style={styles.commentCard}>
          <Text style={styles.commentName}>{comment.name}</Text>
          <Text style={styles.commentEmail}>📧 {comment.email}</Text>
          <Text style={styles.commentBody}>{comment.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  postTitle: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 17,
    color: "#222",
    marginBottom: 8,
    textTransform: "capitalize",
  },
  postBody: {
    textAlign: "center",
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
  authorCard: {
    backgroundColor: "#e8f5e9",
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  sectionLabel: {
    fontWeight: "bold",
    fontSize: 13,
    color: "#4CAF50",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  authorText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 2,
  },
  commentHeader: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  commentCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    borderLeftWidth: 3,
    borderLeftColor: "#2196F3",
  },
  commentName: {
    fontWeight: "bold",
    fontSize: 13,
    color: "#333",
    marginBottom: 2,
    textTransform: "capitalize",
  },
  commentEmail: {
    fontSize: 12,
    color: "#888",
    marginBottom: 6,
  },
  commentBody: {
    fontSize: 13,
    color: "#555",
    lineHeight: 18,
  },
});

function getCommentsByPost(arg0: number) {
    throw new Error("Function not implemented.");
}
