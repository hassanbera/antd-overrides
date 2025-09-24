import { ConfigProvider, Layout, Menu, Button, Card, Table } from "antd";
import {
  HomeOutlined,
  UserOutlined,
  SettingOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

const dataSource = [
  { key: "1", name: "Ali", age: 25, address: "İstanbul" },
  { key: "2", name: "Ayşe", age: 30, address: "Ankara" },
];

const columns = [
  { title: "İsim", dataIndex: "name", key: "name" },
  { title: "Yaş", dataIndex: "age", key: "age" },
  { title: "Adres", dataIndex: "address", key: "address" },
];

export default function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#722ed1",  
          borderRadius: 12,
          fontSize: 16,
        },
        components: {
          Button: {
            borderRadius: 20,
            colorPrimary: "#ff4d4f",
          },
          Card: {
            headerBg: "#fafafa", // # işareti eklendi
            headerFontSize: 18,
          },
        },
      }}
    >
      <Layout style={{ minHeight: "100vh" }}>
        {/* Header */}
        <Header style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "bold",
              marginRight: "20px",
            }}
          >
            AntD Proje
          </div>
          <Menu
            theme="dark"
            mode="horizontal"
            items={[
              { key: "1", icon: <HomeOutlined />, label: "Ana Sayfa" },
              { key: "2", icon: <UserOutlined />, label: "Kullanıcılar" },
              { key: "3", icon: <SettingOutlined />, label: "Ayarlar" },
            ]}
          />
        </Header>

        {/* İçerik */}
        <Content style={{ padding: "20px" }}>
          <Card title="Hoş Geldin" style={{ marginBottom: "20px" }}>
            <p>Bu mini proje Ant Design v5 temalandırma örneğidir 🎨</p>
            <Button type="primary" style={{ marginRight: "10px" }}>
              Primary Button
            </Button>
            <Button>Default Buton</Button>
          </Card>

          <Card title="Kullanıcı Tablosu">
            <Table dataSource={dataSource} columns={columns} pagination={false} />
          </Card>

          <ConfigProvider
            theme={{
              token: { colorPrimary: "#52c41a" },
              components: { Button: { borderRadius: 4 , colorPrimary:"#52c41a" },
                            Card: {headerBg: "#52c41a" } },
            }}
          >
            <Card title="Yeşil Tema Alanı" style={{ marginTop: "20px" }}>
              <Button type="primary">Yeşil Buton</Button>
            </Card>
          </ConfigProvider>
        </Content>

        {/* Footer */}
        <Footer style={{ textAlign: "center" }}>
          © {new Date().getFullYear()} Ant Design Mini Proje
        </Footer>
      </Layout>
    </ConfigProvider>
  );
}
