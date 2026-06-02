/**
 * HỆ THỐNG ĐIỀU PHỐI DRONE - SKYDELIVERY (LEGACY CODE)
 * Vấn đề: Đối tượng rời rạc, không có cấu trúc quản lý tập trung.
 */

// Định nghĩa đối tượng rời rạc
const droneFleet = [
    { id: "D01", battery: 92, status: "available" },
    { id: "D02", battery: 14, status: "charging" },
    { id: "D03", battery: 67, status: "delivering" },
    { id: "D04", battery: 38, status: "available" },
    { id: "D05", battery: 81, status: "delivering" },
    { id: "D06", battery: 5, status: "charging" },
    { id: "D07", battery: 100, status: "available" },
    { id: "D08", battery: 23, status: "charging" },
    { id: "D09", battery: 56, status: "delivering" },
    { id: "D10", battery: 74, status: "available" },
    { id: "D11", battery: 11, status: "charging" },
    { id: "D12", battery: 88, status: "delivering" },
    { id: "D13", battery: 45, status: "available" },
    { id: "D14", battery: 30, status: "charging" },
    { id: "D15", battery: 97, status: "available" },
    { id: "D16", battery: 62, status: "delivering" },
    { id: "D17", battery: 19, status: "charging" },
    { id: "D18", battery: 83, status: "available" },
    { id: "D19", battery: 41, status: "delivering" },
    { id: "D20", battery: 7, status: "charging" }
];
function addDrone(newDrone) {
    droneFleet.push(newDrone);
    return droneFleet;
}
// Hàm điều phối "Chạy bằng cơm"
function dispatchOrder() {
    const drone = droneFleet.find(
        drone => 
            drone.status === "available" && 
            drone.battery > 20
    );
    if (!drone) {
        console.log("Không có Drone nào sẵn sàng");
        return;
    }
    drone.status = "delivering";
    console.log(`Đã điều hướng đơn hàng cho Drone ${drone.id}`);
}
console.log("TRƯỚC KHI DISPATCH:");
console.log(droneFleet);
dispatchOrder();
console.log(droneFleet);