import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import ChartCard from "./ChartCard";

export default function ChartGrid({ charts, setCharts }) {

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(charts);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    setCharts(items);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="charts" direction="horizontal">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "20px",
              overflowX: "auto"
            }}
          >
            {charts.map((chart, index) => (
              <Draggable key={index} draggableId={index.toString()} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                      minWidth: "400px",
                      ...provided.draggableProps.style
                    }}
                  >
                    <ChartCard
                      chart={chart}
                      onDelete={() => {
                        const updated = charts.filter((_, i) => i !== index);
                        setCharts(updated);
                      }}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}