import { StyleSheet } from "react-native";

export const motivatorStyles = StyleSheet.create({
    container: { 
        flex: 1,
        alignItems: "center",
        paddingHorizontal: 20, 
        backgroundColor: "#f5f5f5"
    },
    
    icon: {
        fontSize: 100,
        marginTop: 15, 
    },
    
    titleContainer: {
        flexDirection: 'column',
        alignItems: 'center', 
        alignSelf: 'center', 
        marginVertical: 15,
        width: '100%', 
        paddingHorizontal: 10, 
        justifyContent: 'space-between', 
        marginTop: 40, 
    },

    title: {
        fontSize: 25,
        fontWeight:"bold",
        color: '#FF6B6B', 
        flexShrink: 1,
        marginRight: 0,
        textAlign: 'center' ,
    },

    subtitle: {
        marginVertical: 16,
        fontSize:16,
        color: '#666',
        fontStyle: 'italic',
        textAlign: 'justify',
    },

    input: {
        width: '100%',
        paddingHorizontal: 16,
        height: 50,
        backgroundColor: 'white',
        borderRadius: 10,
        borderColor: '#333',
        borderWidth: StyleSheet.hairlineWidth

    },

    button: {
        backgroundColor: '#4ECDC4', 
        height: 50, 
        width: '100%',
        marginVertical: 16,
        borderRadius: 8, 
        alignItems: 'center',
        justifyContent: 'center'
    },

    button_text: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18 
    },

    card:{
        backgroundColor: 'white',
        borderWidth: 1,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderColor: '#DDD',
        width: '100%',
        marginTop: 5,
        borderRadius: 8,
        flex: 1, 
    },
    
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 2,
        justifyContent: 'space-between', 
        width: '100%',
    },

    card_title: {
        fontWeight: 'bold',
        fontSize: 16,
    },

    card_text: {
        marginTop: 10
    },

    scroll_area: {
        flex: 1, 
        width: '100%',
        marginTop: 10,
    },

    copyButton: {
        alignItems: 'flex-end', 
        justifyContent: 'center',
        paddingHorizontal: 8, 
        marginLeft: 10, 
        paddingVertical: 5, 
    },
    copyButtonText: {
        fontSize: 10,
        color: '#666',
        marginTop: 2, 
        fontWeight: 'bold'
    },
    
    soundButtonArea: {
        alignItems: 'center', 
        justifyContent: 'center',
        marginLeft: 10,
        flexShrink: 0, 
    },
    soundButton: { 
        padding: 8,
        backgroundColor: '#FF6B6B20', 
        borderRadius: 50,
        height: 40,
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 2,
    },
    soundButtonText: { 
        fontSize: 10,
        color: '#FF6B6B', 
        fontWeight: 'bold',
    },
});