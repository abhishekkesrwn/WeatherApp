import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function InfoBox({ data }) {
    const rainyUrl = "https://images.unsplash.com/photo-1498847559558-1e4b1a7f7a2f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const sunnyUrl = "https://images.unsplash.com/photo-1605158080227-fd61e78bdc8b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const coldUrl = "https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?q=80&w=697&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return (
        <div className="InfoBox">
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia

                    sx={{ height: 140 }}
                    image={data.humidity > 60 
                        ? rainyUrl 
                        : data.temp < 25 
                        ? coldUrl 
                        : sunnyUrl
                    }
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {data.city} 
                        {/* icons not supported for newer version of react(19) */}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
                        <p>Temperature : {data.temp}</p>
                        <p>Humidity : {data.humidity}</p>
                        <p>Min Temp : {data.tempmin}</p>
                        <p>Max Temp : {data.tempmax}</p>
                        <p>The weather can be described as <i>{data.weather}</i> and feels like {data.feels_like}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
    )
}