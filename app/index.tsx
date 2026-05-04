import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <View className="flex-1 bg-gray-100 justify-center px-6">
      {/* Title */}
      <Text className="text-3xl font-bold text-center mb-8">
        {isLogin ? "Connexion" : "Créer un compte"}
      </Text>

      {/* Register extra field */}
      {!isLogin && (
        <TextInput
          placeholder="Nom"
          className="bg-white p-4 rounded-xl mb-4 border border-gray-200"
        />
      )}

      <TextInput
        placeholder="Email"
        className="bg-white p-4 rounded-xl mb-4 border border-gray-200"
      />

      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        className="bg-white p-4 rounded-xl mb-6 border border-gray-200"
      />

      {/* Button */}
      <TouchableOpacity className="bg-blue-500 p-4 rounded-xl">
        <Text className="text-white text-center font-semibold">
          {isLogin ? "Se connecter" : "S'inscrire"}
        </Text>
      </TouchableOpacity>

      {/* Switch login/register */}
      <TouchableOpacity className="mt-6" onPress={() => setIsLogin(!isLogin)}>
        <Text className="text-center text-gray-600">
          {isLogin
            ? "Pas de compte ? S'inscrire"
            : "Déjà un compte ? Se connecter"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
