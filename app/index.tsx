import { FlatList, Text, TextInput, TouchableOpacity, View, } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { Image } from "react-native";

type Todo = {
    id: string;
    text: string;
    done: boolean;
};

export default function Index() {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState<Todo[]>([]);

    // fungsiny buat simpen storage
    const simpanKeStorage = async (data: Todo[]) => {
        await AsyncStorage.setItem("todos", JSON.stringify(data));
    };

    // nambah todo
    const tambahTodo = async () => {
        if (!todo.trim()) return;

        const dataBaru: Todo[] = [...todos,
        {
            id: Date.now().toString(),
            text: todo,
            done: false,
        },
        ];

        setTodos(dataBaru);
        simpanKeStorage(dataBaru);
        setTodo("");
    };

    // ngambil todo
    const ambilTodo = async () => {
        const data = await AsyncStorage.getItem("todos");
        if (data) {
            setTodos(JSON.parse(data));
        }
    };

    // toggle checklist
    const toggleTodo = (id: string) => {
        const dataBaru = todos.map((item) => item.id === id ? { ...item, done: !item.done } : item);

        setTodos(dataBaru);
        simpanKeStorage(dataBaru);
    };

    // hapus satu todo
    const hapusTodo = (id: string) => {
        const dataBaru = todos.filter((item) => item.id !== id);
        setTodos(dataBaru);
        simpanKeStorage(dataBaru);
    };

    // hapus semua
    const hapusSemua = async () => {
        await AsyncStorage.removeItem("todos");
        setTodos([]);
    };

    useEffect(() => {
        ambilTodo();
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: "#F28CA0" }}>
            <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10, color: "#fff" }}>
                My List !
            </Text>

            {/* input */}
            <View style={{ flexDirection: "row", marginBottom: 15 }}>
                <TextInput
                    placeholder="ayo tulis list baru . . ."
                    value={todo}
                    onChangeText={setTodo}
                    style={{ flex: 1, backgroundColor: "#A8D5BA", borderRadius: 10, padding: 12, marginRight: 10, }} 
                />

                <TouchableOpacity
                    onPress={tambahTodo}
                    style={{ backgroundColor: "#A8B5D5", paddingHorizontal: 18, justifyContent: "center", borderRadius: 10, }}
                    activeOpacity={0.7} >

                    <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
                        Add
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={{ backgroundColor: "#FDE49C", borderRadius: 12, padding: 15, marginBottom: 10, flexDirection: "row", alignItems: "center", elevation: 3, }} >

                        {/* TEXT */}
                        <Text style={{ flex: 1, fontSize: 16, textDecorationLine: item.done ? "line-through" : "none", color: item.done ? "#999" : "#000", }}>
                            {item.text}
                        </Text>

                        {/* KANAN: CHECKLIST + DELETE */}
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            {/* checklist box */}
                            <TouchableOpacity onPress={() => toggleTodo(item.id)}>
                                <View style={{ width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: "#3E9763", backgroundColor: item.done ? "#4CAF50" : "transparent", marginRight: 12,}} />
                            </TouchableOpacity>

                            {/* icon delete */}
                            <TouchableOpacity onPress={() => hapusTodo(item.id)}>
                                <Image
                                    source={require("../assets/images/trash.png")}
                                    style={{ width: 20, height: 20 }}
                                 />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}